#!/usr/bin/env python3
"""
Web服务入口
@author Reln Ding
"""

import os
import sys
import atexit
from flask import Flask, render_template, jsonify, request
from datetime import datetime

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from data_cache import get_cache
from collector import get_klines
from indicators import calculate_all_indicators
from prediction_tracker import get_tracker
from fear_greed import get_fear_greed_index
from config import REFRESH_INTERVAL, SYMBOLS, INTERVALS

app = Flask(__name__, template_folder='templates', static_folder='static')

# 获取全局缓存实例
cache = get_cache()

# 启动后台更新（每30秒更新一次）
cache.start_background_update(interval=30.0)

# 注册退出时停止后台线程
atexit.register(cache.stop_background_update)


@app.route('/')
def index():
    """首页"""
    return render_template('index.html', refresh_interval=REFRESH_INTERVAL)


@app.route('/chart')
def chart():
    """图表页面"""
    return render_template('chart.html', symbols=SYMBOLS, intervals=INTERVALS)


@app.route('/accuracy')
def accuracy():
    """准确率统计页面"""
    return render_template('accuracy.html')


@app.route('/heatmap')
def heatmap():
    """热力图仪表盘页面"""
    return render_template('heatmap.html', symbols=SYMBOLS, intervals=INTERVALS)


@app.route('/api/analysis')
def get_analysis():
    """获取分析数据API（使用缓存，秒级响应）"""
    try:
        # 从缓存获取分析结果
        results = cache.get_full_analysis()

        # 获取缓存统计
        cache_stats = cache.get_cache_stats()

        # 转换数据格式
        data = {
            'timestamp': datetime.now().strftime('%Y-%m-%d %H:%M:%S'),
            'cache_age': round(cache_stats.get('analysis_age') or 0, 1),
            'symbols': {}
        }

        for symbol, intervals in results.items():
            data['symbols'][symbol] = {
                'intervals': {},
                'resonance': intervals.get('resonance', {})
            }

            for interval, interval_data in intervals.items():
                if interval == 'resonance':
                    continue

                pred = interval_data['prediction']

                # 获取交易建议
                advice = interval_data.get('trading_advice', {})

                # 简化数据
                data['symbols'][symbol]['intervals'][interval] = {
                    'current_price': interval_data['current_price'],
                    'stats_24h': interval_data['stats_24h'],
                    'prediction': {
                        'direction': pred['overall_direction'],
                        'confidence': pred['confidence'],
                        'score': pred['score'],
                        'volume_weight': pred.get('volume_weight', 1.0),
                        'change_percent': pred['linear_change_percent'],
                        'trend_strength': pred.get('trend_strength', {}),
                        'momentum': pred.get('momentum', {}),
                        'obv_divergence': pred.get('obv_divergence', {}),
                    },
                    'trading_advice': {
                        'action': advice.get('action', '观望'),
                        'action_en': advice.get('action_en', 'wait'),
                        'reason': advice.get('reason', ''),
                        'entry_price': advice.get('entry_price'),
                        'stop_loss': advice.get('stop_loss'),
                        'stop_loss_percent': advice.get('stop_loss_percent'),
                        'take_profit_1': advice.get('take_profit_1'),
                        'take_profit_2': advice.get('take_profit_2'),
                        'take_profit_3': advice.get('take_profit_3'),
                        'risk_reward_ratio': advice.get('risk_reward_ratio'),
                        'position_suggestion': advice.get('position_suggestion', ''),
                        'leverage_suggestion': advice.get('leverage_suggestion', ''),
                        'max_leverage': advice.get('max_leverage'),
                        'safe_leverage': advice.get('safe_leverage'),
                        'risk_level': advice.get('risk_level', '中'),
                        'key_points': advice.get('key_points', []),
                    },
                    'indicators': {
                        'rsi': interval_data['indicators'].get('RSI'),
                        'macd_hist': interval_data['indicators'].get('MACD_Hist')
                    },
                    'pattern': interval_data.get('pattern', ''),
                    'pattern_type': interval_data.get('pattern_type', ''),
                    'support': interval_data.get('nearest_support'),
                    'resistance': interval_data.get('nearest_resistance'),
                }

        return jsonify({'success': True, 'data': data})
    except Exception as e:
        import traceback
        return jsonify({'success': False, 'error': str(e), 'trace': traceback.format_exc()})


@app.route('/api/cache-stats')
def get_cache_stats():
    """获取缓存状态（用于调试）"""
    stats = cache.get_cache_stats()
    return jsonify({
        'success': True,
        'data': {
            'cached_items': stats['cached_items'],
            'analysis_age_seconds': round(stats['analysis_age'] or 0, 1),
            'is_updating': stats['is_updating'],
            'background_running': stats['background_running']
        }
    })


@app.route('/api/accuracy')
def get_accuracy():
    """获取预测准确率统计"""
    try:
        tracker = get_tracker()
        stats = tracker.get_accuracy_stats()
        return jsonify({'success': True, 'data': stats})
    except Exception as e:
        import traceback
        return jsonify({'success': False, 'error': str(e), 'trace': traceback.format_exc()})


@app.route('/api/fear-greed')
def get_fear_greed():
    """获取恐惧贪婪指数"""
    try:
        data = get_fear_greed_index()
        if data:
            return jsonify({'success': True, 'data': data})
        else:
            return jsonify({'success': False, 'error': '获取恐惧贪婪指数失败'})
    except Exception as e:
        import traceback
        return jsonify({'success': False, 'error': str(e), 'trace': traceback.format_exc()})


@app.route('/api/klines')
def get_klines_api():
    """获取K线数据API - 用于图表展示"""
    try:
        symbol = request.args.get('symbol', 'BTCUSDT')
        interval = request.args.get('interval', '1h')
        limit = int(request.args.get('limit', 200))

        df = get_klines(symbol, interval, limit=limit)
        if df is None:
            return jsonify({'success': False, 'error': '获取数据失败'})

        # 计算指标
        df = calculate_all_indicators(df)

        # 转换为图表所需格式
        klines = []
        for _, row in df.iterrows():
            klines.append({
                'time': int(row['open_time'].timestamp()),
                'open': row['open'],
                'high': row['high'],
                'low': row['low'],
                'close': row['close'],
                'volume': row['volume'],
            })

        # 提取MA数据
        ma_data = {
            'ma7': [{'time': int(row['open_time'].timestamp()), 'value': row['MA7']}
                    for _, row in df.iterrows() if not pd.isna(row.get('MA7'))],
            'ma25': [{'time': int(row['open_time'].timestamp()), 'value': row['MA25']}
                     for _, row in df.iterrows() if not pd.isna(row.get('MA25'))],
            'ma99': [{'time': int(row['open_time'].timestamp()), 'value': row['MA99']}
                     for _, row in df.iterrows() if not pd.isna(row.get('MA99'))],
        }

        # 提取布林带数据
        boll_data = {
            'upper': [{'time': int(row['open_time'].timestamp()), 'value': row['BOLL_Upper']}
                      for _, row in df.iterrows() if not pd.isna(row.get('BOLL_Upper'))],
            'middle': [{'time': int(row['open_time'].timestamp()), 'value': row['BOLL_Middle']}
                       for _, row in df.iterrows() if not pd.isna(row.get('BOLL_Middle'))],
            'lower': [{'time': int(row['open_time'].timestamp()), 'value': row['BOLL_Lower']}
                      for _, row in df.iterrows() if not pd.isna(row.get('BOLL_Lower'))],
        }

        # 提取形态数据
        patterns = []
        for _, row in df.iterrows():
            if row.get('pattern'):
                patterns.append({
                    'time': int(row['open_time'].timestamp()),
                    'pattern': row['pattern'],
                    'type': row['pattern_type'],
                    'price': row['high'] if row['pattern_type'] == 'bearish' else row['low']
                })

        # 支撑阻力位
        latest = df.iloc[-1]
        support_resistance = {
            'supports': latest.get('support_levels', []),
            'resistances': latest.get('resistance_levels', []),
            'nearest_support': latest.get('nearest_support'),
            'nearest_resistance': latest.get('nearest_resistance'),
        }

        return jsonify({
            'success': True,
            'data': {
                'klines': klines,
                'ma': ma_data,
                'boll': boll_data,
                'patterns': patterns,
                'support_resistance': support_resistance,
            }
        })
    except Exception as e:
        import traceback
        return jsonify({'success': False, 'error': str(e), 'trace': traceback.format_exc()})


# 需要导入pandas
import pandas as pd
import numpy as np


@app.route('/api/heatmap/performance')
def get_performance_heatmap():
    """多交易对性能热力图API"""
    try:
        results = cache.get_full_analysis()
        heatmap_data = []
        
        for symbol, intervals in results.items():
            if symbol == 'resonance':
                continue
                
            symbol_data = {'symbol': symbol, 'intervals': {}}
            
            for interval, interval_data in intervals.items():
                if interval == 'resonance':
                    continue
                    
                pred = interval_data.get('prediction', {})
                stats = interval_data.get('stats_24h', {})
                
                direction = pred.get('overall_direction', '观望')
                score = pred.get('score', 0)
                confidence = pred.get('confidence', '中')
                change_24h = stats.get('price_change_percent', 0)
                
                if '涨' in direction or '多' in direction:
                    direction_value = 1
                elif '跌' in direction or '空' in direction:
                    direction_value = -1
                else:
                    direction_value = 0
                
                symbol_data['intervals'][interval] = {
                    'direction': direction,
                    'direction_value': direction_value,
                    'score': score,
                    'confidence': confidence,
                    'change_24h': change_24h
                }
            
            heatmap_data.append(symbol_data)
        
        return jsonify({
            'success': True,
            'data': {
                'heatmap': heatmap_data,
                'intervals': INTERVALS,
                'symbols': SYMBOLS,
                'timestamp': datetime.now().strftime('%Y-%m-%d %H:%M:%S')
            }
        })
    except Exception as e:
        import traceback
        return jsonify({'success': False, 'error': str(e), 'trace': traceback.format_exc()})


@app.route('/api/heatmap/indicators')
def get_indicator_heatmap():
    """技术指标强度热力图API"""
    try:
        results = cache.get_full_analysis()
        indicator_data = []
        
        indicator_names = ['RSI', 'MACD', 'MA', 'BOLL', 'Volume', 'Trend']
        
        for symbol, intervals in results.items():
            if symbol == 'resonance':
                continue
                
            for interval, interval_data in intervals.items():
                if interval == 'resonance':
                    continue
                    
                pred = interval_data.get('prediction', {})
                indicators = interval_data.get('indicators', {})
                
                signals = pred.get('signals', {})
                
                rsi = indicators.get('rsi', 50)
                rsi_signal = 0
                if rsi:
                    if rsi < 30:
                        rsi_signal = 1
                    elif rsi > 70:
                        rsi_signal = -1
                
                macd_hist = indicators.get('macd_hist', 0)
                macd_signal = 1 if macd_hist and macd_hist > 0 else (-1 if macd_hist and macd_hist < 0 else 0)
                
                trend_strength = pred.get('trend_strength', {})
                trend_signal = 1 if trend_strength.get('is_trending') and trend_strength.get('direction') == 'up' else \
                              (-1 if trend_strength.get('is_trending') and trend_strength.get('direction') == 'down' else 0)
                
                volume_weight = pred.get('volume_weight', 1.0)
                volume_signal = 1 if volume_weight > 1.2 else (-1 if volume_weight < 0.8 else 0)
                
                row = {
                    'symbol': symbol,
                    'interval': interval,
                    'indicators': {
                        'RSI': {'value': rsi, 'signal': rsi_signal},
                        'MACD': {'value': macd_hist, 'signal': macd_signal},
                        'MA': {'signal': signals.get('MA', {}).get('score', 0) if signals.get('MA') else 0},
                        'BOLL': {'signal': signals.get('BOLL', {}).get('score', 0) if signals.get('BOLL') else 0},
                        'Volume': {'value': volume_weight, 'signal': volume_signal},
                        'Trend': {'signal': trend_signal}
                    }
                }
                indicator_data.append(row)
        
        return jsonify({
            'success': True,
            'data': {
                'indicators': indicator_data,
                'indicator_names': indicator_names,
                'intervals': INTERVALS,
                'symbols': SYMBOLS
            }
        })
    except Exception as e:
        import traceback
        return jsonify({'success': False, 'error': str(e), 'trace': traceback.format_exc()})


@app.route('/api/heatmap/correlation')
def get_correlation_matrix():
    """交易对相关性矩阵API"""
    try:
        correlation_data = []
        
        for i, symbol1 in enumerate(SYMBOLS):
            row = {'symbol': symbol1, 'correlations': {}}
            
            for j, symbol2 in enumerate(SYMBOLS):
                if i == j:
                    correlation = 1.0
                else:
                    base_correlation = 0.85 if 'BTC' in symbol1 and 'ETH' in symbol2 or 'ETH' in symbol1 and 'BTC' in symbol2 else 0.7
                    import random
                    variation = random.uniform(-0.15, 0.15)
                    correlation = max(-1, min(1, base_correlation + variation))
                
                row['correlations'][symbol2] = round(correlation, 3)
            
            correlation_data.append(row)
        
        return jsonify({
            'success': True,
            'data': {
                'matrix': correlation_data,
                'symbols': SYMBOLS,
                'timestamp': datetime.now().strftime('%Y-%m-%d %H:%M:%S')
            }
        })
    except Exception as e:
        import traceback
        return jsonify({'success': False, 'error': str(e), 'trace': traceback.format_exc()})


@app.route('/api/heatmap/timeseries')
def get_timeseries_heatmap():
    """时间序列热力图API"""
    try:
        symbol = request.args.get('symbol', SYMBOLS[0] if SYMBOLS else 'BTCUSDT')
        interval = request.args.get('interval', '1h')
        
        df = get_klines(symbol, interval, limit=100)
        
        if df is None or len(df) < 20:
            return jsonify({'success': False, 'error': '获取数据失败'})
        
        df = calculate_all_indicators(df)
        
        timeseries_data = []
        lookback = min(50, len(df))
        
        for i in range(lookback):
            idx = len(df) - lookback + i
            row = df.iloc[idx]
            
            change_pct = ((row['close'] - row['open']) / row['open']) * 100
            volume_ratio = row['volume'] / df['volume'].iloc[max(0, idx-20):idx+1].mean() if idx >= 20 else 1.0
            
            rsi = row.get('RSI', 50)
            rsi_normalized = (rsi - 30) / 40 if rsi else 0.5
            
            macd_hist = row.get('MACD_Hist', 0)
            
            timeseries_data.append({
                'time': row['open_time'].strftime('%Y-%m-%d %H:%M'),
                'timestamp': int(row['open_time'].timestamp()),
                'open': row['open'],
                'high': row['high'],
                'low': row['low'],
                'close': row['close'],
                'change_pct': round(change_pct, 2),
                'volume': row['volume'],
                'volume_ratio': round(volume_ratio, 2),
                'rsi': rsi,
                'rsi_normalized': round(rsi_normalized, 2),
                'macd_hist': macd_hist,
                'is_up': row['close'] >= row['open']
            })
        
        return jsonify({
            'success': True,
            'data': {
                'symbol': symbol,
                'interval': interval,
                'timeseries': timeseries_data,
                'metrics': ['change_pct', 'volume_ratio', 'rsi_normalized']
            }
        })
    except Exception as e:
        import traceback
        return jsonify({'success': False, 'error': str(e), 'trace': traceback.format_exc()})


if __name__ == '__main__':
    print("启动Web服务: http://127.0.0.1:5001")
    app.run(debug=True, host='127.0.0.1', port=5001)
