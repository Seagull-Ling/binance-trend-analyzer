"""
数据采集模块 - 从币安API获取K线数据
@author Reln Ding
"""

import requests
import pandas as pd
import numpy as np
import threading
from datetime import datetime, timedelta
from typing import Optional
from config import BINANCE_BASE_URL, KLINE_LIMIT, BINANCE_API_URLS


_current_api_index = 0
_working_api_url = None
_api_search_completed = False
_use_mock_data = False
_search_lock = threading.Lock()


def get_next_api_url() -> str:
    """循环获取下一个API地址"""
    global _current_api_index, _working_api_url
    
    if _working_api_url:
        return _working_api_url
    
    url = BINANCE_API_URLS[_current_api_index]
    _current_api_index = (_current_api_index + 1) % len(BINANCE_API_URLS)
    return url


def set_working_api_url(url: str):
    """设置当前可用的API地址"""
    global _working_api_url, _api_search_completed, _use_mock_data
    _working_api_url = url
    _api_search_completed = True
    _use_mock_data = False
    print(f"[INFO] 使用可用API: {url}")


def set_use_mock_data():
    """设置使用模拟数据模式"""
    global _api_search_completed, _use_mock_data
    _api_search_completed = True
    _use_mock_data = True
    print("[INFO] 使用模拟数据模式（无法连接币安API）")


def test_api_connection(base_url: str, timeout: int = 5) -> bool:
    """测试API连接是否可用"""
    try:
        url = f"{base_url}/api/v3/ping"
        response = requests.get(url, timeout=timeout)
        return response.status_code == 200
    except Exception:
        return False


def find_working_api() -> Optional[str]:
    """查找可用的API地址"""
    global _working_api_url, _api_search_completed, _use_mock_data
    
    # 快速检查，避免获取锁
    if _api_search_completed:
        if _use_mock_data:
            return None
        if _working_api_url:
            return _working_api_url
    
    # 获取锁，确保只有一个线程在搜索
    with _search_lock:
        # 再次检查，因为其他线程可能已经完成了搜索
        if _api_search_completed:
            if _use_mock_data:
                return None
            if _working_api_url:
                return _working_api_url
        
        print("[INFO] 搜索可用的币安API...")
        for url in BINANCE_API_URLS:
            if test_api_connection(url, timeout=3):
                set_working_api_url(url)
                return url
        
        set_use_mock_data()
        return None


def generate_mock_klines(symbol: str, interval: str, limit: int = KLINE_LIMIT) -> pd.DataFrame:
    """
    生成模拟K线数据（当无法连接币安API时使用）
    
    Args:
        symbol: 交易对
        interval: 周期
        limit: 数量
    
    Returns:
        DataFrame包含模拟K线数据
    """
    np.random.seed(hash(symbol + interval) % 2**32)
    
    base_price = {
        'BTCUSDT': 65000,
        'ETHUSDT': 3500,
        'BNBUSDT': 580,
        'SOLUSDT': 145,
        'XRPUSDT': 0.52,
        'ADAUSDT': 0.45,
        'DOGEUSDT': 0.12,
    }.get(symbol, 100)
    
    interval_minutes = {
        '1m': 1, '3m': 3, '5m': 5, '15m': 15, '30m': 30,
        '1h': 60, '2h': 120, '4h': 240, '6h': 360, '8h': 480,
        '12h': 720, '1d': 1440, '3d': 4320, '1w': 10080
    }
    
    minutes = interval_minutes.get(interval, 60)
    current_time = datetime.now()
    
    data = []
    price = base_price
    
    for i in range(limit, 0, -1):
        open_time = current_time - timedelta(minutes=minutes * i)
        
        volatility = base_price * 0.005
        change = np.random.normal(0, volatility)
        price = max(base_price * 0.5, min(base_price * 1.5, price + change))
        
        open_price = price
        close_price = price + np.random.uniform(-volatility, volatility)
        high_price = max(open_price, close_price) + np.random.uniform(0, volatility * 0.5)
        low_price = min(open_price, close_price) - np.random.uniform(0, volatility * 0.5)
        
        volume = np.random.uniform(base_price * 0.1, base_price * 0.5)
        
        data.append({
            'open_time': open_time,
            'open': round(open_price, 2),
            'high': round(high_price, 2),
            'low': round(low_price, 2),
            'close': round(close_price, 2),
            'volume': round(volume, 6),
            'close_time': open_time + timedelta(minutes=minutes)
        })
    
    df = pd.DataFrame(data)
    
    for col in ['open', 'high', 'low', 'close', 'volume']:
        df[col] = df[col].astype(float)
    
    return df


def generate_mock_ticker_price(symbol: str) -> float:
    """生成模拟价格数据"""
    np.random.seed(hash(symbol) % 2**32)
    
    base_price = {
        'BTCUSDT': 65000,
        'ETHUSDT': 3500,
        'BNBUSDT': 580,
        'SOLUSDT': 145,
        'XRPUSDT': 0.52,
        'ADAUSDT': 0.45,
        'DOGEUSDT': 0.12,
    }.get(symbol, 100)
    
    return base_price + np.random.uniform(-base_price * 0.02, base_price * 0.02)


def generate_mock_24h_stats(symbol: str) -> dict:
    """生成模拟24小时统计数据"""
    np.random.seed(hash(symbol + '24h') % 2**32)
    
    base_price = {
        'BTCUSDT': 65000,
        'ETHUSDT': 3500,
        'BNBUSDT': 580,
        'SOLUSDT': 145,
        'XRPUSDT': 0.52,
        'ADAUSDT': 0.45,
        'DOGEUSDT': 0.12,
    }.get(symbol, 100)
    
    price_change_percent = np.random.uniform(-5, 5)
    price_change = base_price * price_change_percent / 100
    
    return {
        'price_change': price_change,
        'price_change_percent': price_change_percent,
        'high_price': base_price * 1.05,
        'low_price': base_price * 0.95,
        'volume': base_price * np.random.uniform(100, 1000),
        'quote_volume': base_price * base_price * np.random.uniform(100, 1000)
    }


def get_klines(symbol: str, interval: str, limit: int = KLINE_LIMIT) -> Optional[pd.DataFrame]:
    """
    获取K线数据（自动尝试多个API地址，失败时使用模拟数据）

    Args:
        symbol: 交易对，如 BTCUSDT
        interval: K线周期，如 30m, 1h
        limit: 获取K线数量

    Returns:
        DataFrame包含: open_time, open, high, low, close, volume, close_time
    """
    api_url = find_working_api()
    
    if api_url is None:
        print(f"[INFO] 使用模拟K线数据: {symbol} {interval}")
        return generate_mock_klines(symbol, interval, limit)
    
    url = f"{api_url}/api/v3/klines"
    params = {
        "symbol": symbol,
        "interval": interval,
        "limit": limit
    }

    try:
        response = requests.get(url, params=params, timeout=15)
        response.raise_for_status()
        data = response.json()

        df = pd.DataFrame(data, columns=[
            'open_time', 'open', 'high', 'low', 'close', 'volume',
            'close_time', 'quote_volume', 'trades', 'taker_buy_base',
            'taker_buy_quote', 'ignore'
        ])

        df['open_time'] = pd.to_datetime(df['open_time'], unit='ms')
        df['close_time'] = pd.to_datetime(df['close_time'], unit='ms')

        for col in ['open', 'high', 'low', 'close', 'volume', 'quote_volume']:
            df[col] = df[col].astype(float)

        df = df[['open_time', 'open', 'high', 'low', 'close', 'volume', 'close_time']]

        return df

    except requests.RequestException as e:
        print(f"[ERROR] 获取K线数据失败 {symbol} {interval}: {e}")
        print(f"[INFO] 回退到模拟数据")
        global _working_api_url
        _working_api_url = None
        return generate_mock_klines(symbol, interval, limit)


def get_ticker_price(symbol: str) -> Optional[float]:
    """
    获取当前价格（自动尝试多个API地址，失败时使用模拟数据）

    Args:
        symbol: 交易对

    Returns:
        当前价格
    """
    api_url = find_working_api()
    
    if api_url is None:
        print(f"[INFO] 使用模拟价格数据: {symbol}")
        return generate_mock_ticker_price(symbol)
    
    url = f"{api_url}/api/v3/ticker/price"
    params = {"symbol": symbol}

    try:
        response = requests.get(url, params=params, timeout=10)
        response.raise_for_status()
        data = response.json()
        return float(data['price'])
    except requests.RequestException as e:
        print(f"[ERROR] 获取价格失败 {symbol}: {e}")
        print(f"[INFO] 回退到模拟数据")
        global _working_api_url
        _working_api_url = None
        return generate_mock_ticker_price(symbol)


def get_24h_stats(symbol: str) -> Optional[dict]:
    """
    获取24小时统计数据（自动尝试多个API地址，失败时使用模拟数据）

    Args:
        symbol: 交易对

    Returns:
        24小时统计信息
    """
    api_url = find_working_api()
    
    if api_url is None:
        print(f"[INFO] 使用模拟24h统计数据: {symbol}")
        return generate_mock_24h_stats(symbol)
    
    url = f"{api_url}/api/v3/ticker/24hr"
    params = {"symbol": symbol}

    try:
        response = requests.get(url, params=params, timeout=10)
        response.raise_for_status()
        data = response.json()
        return {
            'price_change': float(data['priceChange']),
            'price_change_percent': float(data['priceChangePercent']),
            'high_price': float(data['highPrice']),
            'low_price': float(data['lowPrice']),
            'volume': float(data['volume']),
            'quote_volume': float(data['quoteVolume'])
        }
    except requests.RequestException as e:
        print(f"[ERROR] 获取24h统计失败 {symbol}: {e}")
        print(f"[INFO] 回退到模拟数据")
        global _working_api_url
        _working_api_url = None
        return generate_mock_24h_stats(symbol)
