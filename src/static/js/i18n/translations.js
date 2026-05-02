/**
 * 多语言翻译系统
 */

const translations = {
    zh: {
        // 通用导航
        nav_trend: '趋势分析',
        nav_chart: 'K线图表',
        nav_accuracy: '准确率统计',
        nav_heatmap: '热力图仪表盘',
        nav_tutorial: '新手教程',
        nav_settings: '设置',
        
        // 头部
        header_title: '币安趋势分析',
        header_updating: '刷新中',
        header_ok: '正常',
        header_error: '错误',
        updated_at: '更新于',
        loading: '加载中...',
        
        // 语言
        language: '语言',
        language_zh: '中文',
        language_en: 'English',
        
        // 恐惧贪婪指数
        fng_title: 'Fear & Greed Index',
        fng_extreme_fear: '极度恐惧',
        fng_fear: '恐惧',
        fng_neutral: '中性',
        fng_greed: '贪婪',
        fng_extreme_greed: '极度贪婪',
        fng_signal_buy: '当前市场情绪极度恐惧，可能是较好的买入时机',
        fng_signal_caution: '当前市场情绪恐惧，可保持谨慎',
        fng_signal_neutral: '当前市场情绪中性，可等待更明确信号',
        fng_signal_sell: '当前市场情绪极度贪婪，需警惕回调风险',
        fng_update_time: '更新时间',
        fng_load_failed: '恐惧贪婪指数获取失败',
        fng_loading: '恐惧贪婪指数加载中...',
        
        // 周期
        interval_5m: '5分钟',
        interval_15m: '15分钟',
        interval_30m: '30分钟',
        interval_1h: '1小时',
        interval_4h: '4小时',
        interval_1d: '日线',
        
        // 趋势方向
        direction_bullish: '看涨',
        direction_bearish: '看跌',
        direction_neutral: '观望',
        direction_strong_bullish: '强烈看涨',
        direction_strong_bearish: '强烈看跌',
        direction_bullish_slight: '偏多',
        direction_bearish_slight: '偏空',
        
        // 置信度
        confidence_very_high: '极高',
        confidence_high: '高',
        confidence_medium_high: '中高',
        confidence_medium: '中',
        confidence_low: '低',
        confidence_none: '无',
        
        // 共振
        resonance_title: '多周期共振分析',
        resonance_full: '完全共振',
        resonance_high: '高度共振',
        resonance_partial: '部分共振',
        resonance_none: '无共振',
        bullish_intervals: '看涨周期',
        bearish_intervals: '看跌周期',
        
        // 交易建议
        trading_advice_title: '交易建议',
        advice_action_long: '建议做多',
        advice_action_consider_long: '可考虑做多',
        advice_action_wait: '观望',
        advice_action_short: '建议做空',
        advice_action_consider_short: '可考虑做空',
        
        // 交易建议详情
        label_entry_price: '入场价',
        label_stop_loss: '止损价',
        label_take_profit_1: '止盈1 (30%)',
        label_take_profit_2: '止盈2 (40%)',
        label_take_profit_3: '止盈3 (30%)',
        label_position: '仓位',
        label_risk_reward: '风险收益比',
        label_risk_level: '风险',
        risk_low: '低',
        risk_medium: '中',
        risk_high: '高',
        key_points: '关键提示',
        
        // 杠杆建议
        leverage_suggestion: '杠杆建议',
        leverage_range: '杠杆范围',
        
        // 准确率统计页面
        accuracy_title: '预测准确率统计',
        accuracy_overall: '总体预测准确率',
        accuracy_verified: '已验证',
        accuracy_correct: '预测正确',
        accuracy_pending: '待验证',
        accuracy_total: '总预测数',
        by_interval: '按周期统计',
        by_confidence: '按置信度统计',
        stats_explanation: '统计说明',
        stats_note_1: '预测方向与实际价格变化方向一致视为正确',
        stats_note_2: '价格变化幅度 >0.1% 视为有方向性变化',
        stats_note_3: '各周期按对应时间自动验证',
        stats_note_4: '准确率 >=60% 为高，45%-60% 为中，<45% 为低',
        no_data: '暂无已验证的预测数据',
        no_data_hint: '系统将在预测后自动验证准确率',
        pending_hint: '待验证',
        auto_record: '数据每次预测后自动记录，按周期时间自动验证准确率',
        
        // K线图表页面
        chart_title: 'K线图表分析',
        chart_symbol: '交易对',
        chart_interval: '周期',
        chart_ma: 'MA',
        chart_boll: '布林带',
        chart_volume: '成交量',
        chart_patterns: '形态标记',
        chart_sr: '支撑阻力',
        
        // 信息面板
        info_current: '当前信息',
        info_price: '价格',
        info_24h_change: '24h涨跌',
        info_patterns: 'K线形态',
        info_supports: '支撑位',
        info_resistances: '阻力位',
        no_pattern: '暂无形态',
        no_level: '暂无',
        
        // 热力图仪表盘
        heatmap_title: '热力图仪表盘',
        heatmap_performance: '多交易对性能热力图',
        heatmap_indicator: '技术指标强度热力图',
        heatmap_correlation: '交易对相关性矩阵',
        heatmap_timeseries: '时间序列热力图',
        heatmap_3d_view: '3D视图',
        heatmap_normal_view: '普通视图',
        heatmap_bullish: '看涨',
        heatmap_bearish: '看跌',
        heatmap_neutral: '中性',
        heatmap_strong: '强',
        heatmap_weak: '弱',
        heatmap_correlation_positive: '正相关',
        heatmap_correlation_negative: '负相关',
        
        // 教程系统
        tutorial_title: '新手教程',
        tutorial_welcome: '欢迎使用币安趋势分析系统！',
        tutorial_intro: '让我为您介绍系统的各个功能模块。',
        tutorial_skip: '跳过教程',
        tutorial_next: '下一步',
        tutorial_prev: '上一步',
        tutorial_finish: '完成',
        tutorial_restart: '重新开始教程',
        tutorial_close: '关闭',
        
        // 教程步骤 - 趋势面板
        tutorial_step1_title: '趋势面板',
        tutorial_step1_desc: '这是系统的核心区域，显示各交易对的实时趋势分析数据。每个卡片包含当前价格、24小时涨跌幅、以及多周期的方向预测。',
        tutorial_step1_highlight: '点击各周期卡片使用不同颜色表示：绿色=看涨，红色=看跌，灰色=观望',
        
        // 教程步骤 - 多周期共振
        tutorial_step2_title: '多周期共振分析',
        tutorial_step2_desc: '这个区域显示多周期方向的一致性。当多个周期同时看涨或看跌时，信号更加可靠。',
        tutorial_step2_highlight: '完全共振=所有周期方向一致，是最强信号',
        
        // 教程步骤 - 交易建议
        tutorial_step3_title: '交易建议',
        tutorial_step3_desc: '基于多指标分析生成的智能交易建议，包含入场价、止损价、止盈位、杠杆建议等。',
        tutorial_step3_highlight: '可切换不同周期查看对应建议，建议会根据周期自动保存',
        
        // 教程步骤 - 恐惧贪婪指数
        tutorial_step4_title: '恐惧贪婪指数',
        tutorial_step4_desc: '反映市场整体情绪指标，0-100区间。极度恐惧可能是买入时机，极度贪婪需警惕风险。',
        tutorial_step4_highlight: '红色=恐惧，绿色=贪婪，是很好的反向指标',
        
        // 教程步骤 - K线图表
        tutorial_step5_title: 'K线图表',
        tutorial_step5_desc: '专业的K线图界面，支持MA均线、布林带、成交量、形态标记、支撑阻力线等技术分析工具。',
        tutorial_step5_highlight: '点击顶部导航"K线图表"进入详细图表页面',
        
        // 教程步骤 - 准确率统计
        tutorial_step6_title: '预测准确率',
        tutorial_step6_desc: '系统自动记录并验证历史预测的准确率。可按周期和置信度查看统计数据。',
        tutorial_step6_highlight: '高置信度预测通常有更高的准确率',
        
        // 悬浮提示 - 功能说明
        tooltip_resonance: '多周期共振：判断各周期方向一致性，方向越一致信号越可靠',
        tooltip_confidence: '置信度：基于多指标综合评估的信号强度',
        tooltip_leverage: '杠杆建议：根据波动率、置信度、趋势强度综合计算',
        tooltip_stop_loss: '止损价：基于ATR或最近支撑/阻力位计算',
        tooltip_take_profit: '止盈位：按风险收益比1.5、2.5、4倍设置',
        tooltip_pattern: '形态识别：自动识别18种经典K线形态',
        tooltip_fng: '恐惧贪婪指数：市场情绪指标，反向参考',
        tooltip_score: '综合评分：多指标加权得分，越高信号越强',
        tooltip_volume_weight: '成交量权重：放量时权重更高',
        
        // 风险提示
        risk_warning: '风险提示：以上分析仅供参考，不构成投资建议，投资有风险，入市需谨慎！',
        
        // 3D图表
        view_3d: '3D视图',
        view_normal: '普通视图',
        dimension_time: '时间维度',
        dimension_price: '价格维度',
        dimension_volume: '成交量维度',
        rotate_3d: '旋转',
        zoom_3d: '缩放',
        
        // 热力图
        heatmap_legend_high: '高',
        heatmap_legend_low: '低',
        heatmap_legend_positive: '正相关',
        heatmap_legend_negative: '负相关',
        
        // 通用状态
        status_loading: '加载数据中...',
        status_error: '获取数据失败',
        status_success: '数据加载成功',
        
        // 按钮
        btn_refresh: '刷新',
        btn_save: '保存',
        btn_cancel: '取消',
        btn_confirm: '确认',
        btn_back: '返回',
    },
    
    en: {
        // Common Navigation
        nav_trend: 'Trend Analysis',
        nav_chart: 'Candlestick Chart',
        nav_accuracy: 'Accuracy Stats',
        nav_heatmap: 'Heatmap Dashboard',
        nav_tutorial: 'Tutorial',
        nav_settings: 'Settings',
        
        // Header
        header_title: 'Binance Trend Analyzer',
        header_updating: 'Updating',
        header_ok: 'OK',
        header_error: 'Error',
        updated_at: 'Updated at',
        loading: 'Loading...',
        
        // Language
        language: 'Language',
        language_zh: '中文',
        language_en: 'English',
        
        // Fear & Greed
        fng_title: 'Fear & Greed Index',
        fng_extreme_fear: 'Extreme Fear',
        fng_fear: 'Fear',
        fng_neutral: 'Neutral',
        fng_greed: 'Greed',
        fng_extreme_greed: 'Extreme Greed',
        fng_signal_buy: 'Market sentiment is extreme fear, potentially a good buying opportunity',
        fng_signal_caution: 'Market sentiment is fear, remain cautious',
        fng_signal_neutral: 'Market sentiment is neutral, wait for clearer signals',
        fng_signal_sell: 'Market sentiment is extreme greed, beware of pullback risk',
        fng_update_time: 'Update Time',
        fng_load_failed: 'Failed to load Fear & Greed Index',
        fng_loading: 'Loading Fear & Greed Index...',
        
        // Intervals
        interval_5m: '5 Min',
        interval_15m: '15 Min',
        interval_30m: '30 Min',
        interval_1h: '1 Hour',
        interval_4h: '4 Hours',
        interval_1d: '1 Day',
        
        // Directions
        direction_bullish: 'Bullish',
        direction_bearish: 'Bearish',
        direction_neutral: 'Neutral',
        direction_strong_bullish: 'Strong Bullish',
        direction_strong_bearish: 'Strong Bearish',
        direction_bullish_slight: 'Slightly Bullish',
        direction_bearish_slight: 'Slightly Bearish',
        
        // Confidence
        confidence_very_high: 'Very High',
        confidence_high: 'High',
        confidence_medium_high: 'Medium-High',
        confidence_medium: 'Medium',
        confidence_low: 'Low',
        confidence_none: 'None',
        
        // Resonance
        resonance_title: 'Multi-Timeframe Resonance',
        resonance_full: 'Full Resonance',
        resonance_high: 'High Resonance',
        resonance_partial: 'Partial Resonance',
        resonance_none: 'No Resonance',
        bullish_intervals: 'Bullish Intervals',
        bearish_intervals: 'Bearish Intervals',
        
        // Trading Advice
        trading_advice_title: 'Trading Advice',
        advice_action_long: 'Suggest Long',
        advice_action_consider_long: 'Consider Long',
        advice_action_wait: 'Wait',
        advice_action_short: 'Suggest Short',
        advice_action_consider_short: 'Consider Short',
        
        // Advice Details
        label_entry_price: 'Entry Price',
        label_stop_loss: 'Stop Loss',
        label_take_profit_1: 'TP1 (30%)',
        label_take_profit_2: 'TP2 (40%)',
        label_take_profit_3: 'TP3 (30%)',
        label_position: 'Position',
        label_risk_reward: 'Risk/Reward',
        label_risk_level: 'Risk',
        risk_low: 'Low',
        risk_medium: 'Medium',
        risk_high: 'High',
        key_points: 'Key Points',
        
        // Leverage
        leverage_suggestion: 'Leverage Suggestion',
        leverage_range: 'Leverage Range',
        
        // Accuracy Page
        accuracy_title: 'Prediction Accuracy',
        accuracy_overall: 'Overall Accuracy',
        accuracy_verified: 'Verified',
        accuracy_correct: 'Correct',
        accuracy_pending: 'Pending',
        accuracy_total: 'Total',
        by_interval: 'By Interval',
        by_confidence: 'By Confidence',
        stats_explanation: 'Statistics Explanation',
        stats_note_1: 'Prediction matches actual price direction = correct',
        stats_note_2: 'Price change > 0.1% considered directional',
        stats_note_3: 'Auto-verified after corresponding time per interval',
        stats_note_4: '>=60% = High, 45-60% = Medium, <45% = Low',
        no_data: 'No verified prediction data yet',
        no_data_hint: 'System will auto-verify after predictions',
        pending_hint: 'Pending',
        auto_record: 'Data recorded automatically, verified by interval time',
        
        // Chart Page
        chart_title: 'Candlestick Chart Analysis',
        chart_symbol: 'Symbol',
        chart_interval: 'Interval',
        chart_ma: 'MA',
        chart_boll: 'Bollinger',
        chart_volume: 'Volume',
        chart_patterns: 'Patterns',
        chart_sr: 'Support/Resistance',
        
        // Info Panel
        info_current: 'Current Info',
        info_price: 'Price',
        info_24h_change: '24h Change',
        info_patterns: 'Candlestick Patterns',
        info_supports: 'Support Levels',
        info_resistances: 'Resistance Levels',
        no_pattern: 'No Patterns',
        no_level: 'None',
        
        // Heatmap
        heatmap_title: 'Heatmap Dashboard',
        heatmap_performance: 'Multi-Symbol Performance Heatmap',
        heatmap_indicator: 'Indicator Strength Heatmap',
        heatmap_correlation: 'Symbol Correlation Matrix',
        heatmap_timeseries: 'Time Series Heatmap',
        heatmap_3d_view: '3D View',
        heatmap_normal_view: 'Normal View',
        heatmap_bullish: 'Bullish',
        heatmap_bearish: 'Bearish',
        heatmap_neutral: 'Neutral',
        heatmap_strong: 'Strong',
        heatmap_weak: 'Weak',
        heatmap_correlation_positive: 'Positive',
        heatmap_correlation_negative: 'Negative',
        
        // Tutorial
        tutorial_title: 'Tutorial',
        tutorial_welcome: 'Welcome to Binance Trend Analyzer!',
        tutorial_intro: 'Let me introduce you to all the features of this system.',
        tutorial_skip: 'Skip',
        tutorial_next: 'Next',
        tutorial_prev: 'Previous',
        tutorial_finish: 'Finish',
        tutorial_restart: 'Restart Tutorial',
        tutorial_close: 'Close',
        
        // Tutorial Steps
        tutorial_step1_title: 'Trend Panel',
        tutorial_step1_desc: 'This is the core area showing real-time trend analysis for each symbol. Each card includes current price, 24h change, and multi-timeframe direction predictions.',
        tutorial_step1_highlight: 'Colors: Green=Bullish, Red=Bearish, Gray=Neutral',
        
        tutorial_step2_title: 'Multi-Timeframe Resonance',
        tutorial_step2_desc: 'This area shows the consistency of directions across timeframes. When multiple timeframes agree, the signal is more reliable.',
        tutorial_step2_highlight: 'Full Resonance = All timeframes agree, strongest signal',
        
        tutorial_step3_title: 'Trading Advice',
        tutorial_step3_desc: 'Smart trading advice based on multi-indicator analysis, including entry price, stop loss, take profit levels, and leverage suggestions.',
        tutorial_step3_highlight: 'Switch between timeframes to view corresponding advice',
        
        tutorial_step4_title: 'Fear & Greed Index',
        tutorial_step4_desc: 'Market sentiment indicator (0-100). Extreme fear may be a buying opportunity, extreme greed warrants caution.',
        tutorial_step4_highlight: 'Red=Fear, Green=Greed, good contrarian indicator',
        
        tutorial_step5_title: 'Candlestick Chart',
        tutorial_step5_desc: 'Professional candlestick chart with MA, Bollinger Bands, Volume, Pattern Markers, Support/Resistance lines.',
        tutorial_step5_highlight: 'Click "Candlestick Chart" in navigation for detailed view',
        
        tutorial_step6_title: 'Prediction Accuracy',
        tutorial_step6_desc: 'System automatically records and verifies historical prediction accuracy. View statistics by interval and confidence level.',
        tutorial_step6_highlight: 'Higher confidence predictions usually have better accuracy',
        
        // Tooltips
        tooltip_resonance: 'Multi-Timeframe Resonance: Direction consistency across timeframes, more consistent = more reliable',
        tooltip_confidence: 'Confidence: Signal strength based on multi-indicator evaluation',
        tooltip_leverage: 'Leverage: Calculated from volatility, confidence, and trend strength',
        tooltip_stop_loss: 'Stop Loss: Based on ATR or nearest support/resistance',
        tooltip_take_profit: 'Take Profit: Set at 1.5x, 2.5x, 4x risk-reward ratio',
        tooltip_pattern: 'Pattern Recognition: Auto-detects 18 classic candlestick patterns',
        tooltip_fng: 'Fear & Greed: Market sentiment indicator, use as contrarian',
        tooltip_score: 'Score: Weighted multi-indicator score, higher = stronger signal',
        tooltip_volume_weight: 'Volume Weight: Higher weight on volume spikes',
        
        // Risk Warning
        risk_warning: 'Risk Warning: Analysis for reference only, not investment advice. Trading involves risk.',
        
        // 3D Chart
        view_3d: '3D View',
        view_normal: 'Normal View',
        dimension_time: 'Time Dimension',
        dimension_price: 'Price Dimension',
        dimension_volume: 'Volume Dimension',
        rotate_3d: 'Rotate',
        zoom_3d: 'Zoom',
        
        // Heatmap Legend
        heatmap_legend_high: 'High',
        heatmap_legend_low: 'Low',
        heatmap_legend_positive: 'Positive',
        heatmap_legend_negative: 'Negative',
        
        // Status
        status_loading: 'Loading data...',
        status_error: 'Failed to fetch data',
        status_success: 'Data loaded successfully',
        
        // Buttons
        btn_refresh: 'Refresh',
        btn_save: 'Save',
        btn_cancel: 'Cancel',
        btn_confirm: 'Confirm',
        btn_back: 'Back',
    }
};

// 语言管理
let currentLang = localStorage.getItem('language') || 'zh';

function getTranslation(key, params = {}) {
    let text = translations[currentLang]?.[key] || translations['zh'][key] || key;
    for (const [k, v] of Object.entries(params)) {
        text = text.replace(`{${k}}`, v);
    }
    return text;
}

function t(key, params) {
    return getTranslation(key, params);
}

function setLanguage(lang) {
    if (translations[lang]) {
        currentLang = lang;
        localStorage.setItem('language', lang);
        document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
        return true;
    }
    return false;
}

function getLanguage() {
    return currentLang;
}

// 自动翻译页面元素（带 data-i18n 属性的元素）
function translatePage() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (key) {
            el.textContent = t(key);
        }
    });
    
    document.querySelectorAll('[data-i18n-attr]').forEach(el => {
        const attrData = el.getAttribute('data-i18n-attr');
        if (attrData) {
            const [attr, key] = attrData.split(':');
            if (attr && key) {
                el.setAttribute(attr, t(key));
            }
        }
    });
}

// 导出供其他脚本使用
window.i18n = {
    translations,
    currentLang,
    t,
    setLanguage,
    getLanguage,
    translatePage
};
