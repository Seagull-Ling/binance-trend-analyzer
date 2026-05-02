/**
 * 悬浮提示管理器
 * - 为关键功能添加带说明的悬浮提示
 * - 支持多语言
 */

class TooltipManager {
    constructor() {
        this.activeTooltip = null;
        this.timeoutId = null;
        this.bubble = null;
        
        // 工具提示定义
        this.tooltips = {
            // 多周期共振
            resonance: {
                title: i18n?.t('tooltip_resonance') || '多周期共振',
                desc: '判断各周期方向一致性。方向越一致，信号越可靠。\n\n完全共振 = 所有周期方向一致（最强信号）\n高度共振 = 75%以上周期方向一致\n部分共振 = 50%以上周期方向一致'
            },
            
            // 置信度
            confidence: {
                title: i18n?.t('tooltip_confidence') || '置信度',
                desc: '基于多指标综合评估的信号强度。\n\n极高 = 强趋势 + 多周期共振 + 高成交量\n高 = 趋势明确 + 指标一致\n中高 = 有一定信号但需谨慎\n中 = 信号较弱\n低 = 方向不明，建议观望'
            },
            
            // 杠杆建议
            leverage: {
                title: i18n?.t('tooltip_leverage') || '杠杆建议',
                desc: '根据波动率、置信度、趋势强度综合计算。\n\n极高置信度: 最高20x\n高置信度: 最高15x\n中高置信度: 最高10x\n其他: 最高5x\n\n安全杠杆 = 建议使用的保守杠杆'
            },
            
            // 止损
            stopLoss: {
                title: i18n?.t('tooltip_stop_loss') || '止损价',
                desc: '基于以下逻辑计算：\n1. 1.5倍ATR（平均真实波幅）\n2. 或最近的支撑位/阻力位\n\n取两者中更有利的位置作为止损。\n\n做多时：止损设在支撑位下方\n做空时：止损设在阻力位上方'
            },
            
            // 止盈
            takeProfit: {
                title: i18n?.t('tooltip_take_profit') || '止盈位',
                desc: '按风险收益比设置三级止盈：\n\n止盈1 (TP1): 1.5倍风险收益比，平仓30%\n止盈2 (TP2): 2.5倍风险收益比，平仓40%\n止盈3 (TP3): 4倍风险收益比，平仓30%\n\n风险 = 入场价 - 止损价'
            },
            
            // 形态识别
            pattern: {
                title: i18n?.t('tooltip_pattern') || 'K线形态',
                desc: '系统自动识别18种经典K线形态：\n\n看涨形态：锤子线、倒锤子线、看涨吞没、早晨之星、刺透形态、三只白兵等\n看跌形态：射击之星、上吊线、看跌吞没、黄昏之星、乌云盖顶、三只黑鸦等\n\n形态出现在关键支撑/阻力位时更可靠'
            },
            
            // 恐惧贪婪指数
            fearGreed: {
                title: i18n?.t('tooltip_fng') || '恐惧贪婪指数',
                desc: '市场情绪指标，范围0-100。\n\n0-24: 极度恐惧 - 可能是买入时机\n25-44: 恐惧 - 保持谨慎\n45-55: 中性 - 等待明确信号\n56-75: 贪婪 - 注意风险\n76-100: 极度贪婪 - 警惕回调\n\n这是一个反向指标：别人恐惧时我贪婪，别人贪婪时我恐惧'
            },
            
            // 综合评分
            score: {
                title: i18n?.t('tooltip_score') || '综合评分',
                desc: '多指标加权综合得分。\n\n评分基于：\n- 技术指标信号（MA、RSI、MACD、BOLL）\n- 趋势强度（ADX）\n- 动量指标\n- 成交量确认\n\n越高表示信号越强'
            },
            
            // 成交量权重
            volumeWeight: {
                title: i18n?.t('tooltip_volume_weight') || '成交量权重',
                desc: '成交量在信号中的权重。\n\n放量时（成交量高于均线）：权重增加\n缩量时（成交量低于均线）：权重减少\n\n放量配合的价格变动更可靠，代表有大资金参与'
            },
            
            // 风险等级
            riskLevel: {
                title: '风险等级',
                desc: '基于波动率、置信度、ATR综合评估。\n\n低风险：低波动 + 高置信度\n中风险：中等波动\n高风险：高波动或低置信度\n\n风险越高，建议使用越低的杠杆'
            },
            
            // 风险收益比
            riskReward: {
                title: '风险收益比',
                desc: '潜在收益与潜在风险的比值。\n\n计算公式：\n(止盈价 - 入场价) / (入场价 - 止损价)\n\n高风险收益比(>2)的交易更值得参与'
            },
            
            // 支撑位
            support: {
                title: '支撑位',
                desc: '历史上价格多次反弹的价位。\n\n支撑位是买方力量聚集的区域，价格下跌到此处时容易获得支撑反弹。\n\n被跌破的支撑位会变成阻力位。'
            },
            
            // 阻力位
            resistance: {
                title: '阻力位',
                desc: '历史上价格多次回落的价位。\n\n阻力位是卖方力量聚集的区域，价格上涨到此处时容易遇到阻力回落。\n\n被突破的阻力位会变成支撑位。'
            }
        };
    }

    /**
     * 初始化
     */
    init() {
        this.createBubble();
        this.setupTooltips();
    }

    /**
     * 创建悬浮提示气泡
     */
    createBubble() {
        this.bubble = document.createElement('div');
        this.bubble.id = 'global-tooltip-bubble';
        this.bubble.className = 'tooltip-bubble';
        document.body.appendChild(this.bubble);
    }

    /**
     * 设置所有悬浮提示
     * 查找带 data-tooltip 属性的元素
     */
    setupTooltips() {
        document.querySelectorAll('[data-tooltip]').forEach(el => {
            const tooltipKey = el.getAttribute('data-tooltip');
            this.bindElement(el, tooltipKey);
        });
        
        // 动态创建的元素也需要支持，可以使用事件委托
        document.addEventListener('mouseenter', (e) => {
            if (!e.target || typeof e.target.closest !== 'function') {
                return;
            }
            const el = e.target.closest('[data-tooltip]');
            if (el && !el._tooltipBound) {
                const tooltipKey = el.getAttribute('data-tooltip');
                this.bindElement(el, tooltipKey);
            }
        }, true);
    }

    /**
     * 绑定元素与提示
     */
    bindElement(element, tooltipKey) {
        element._tooltipBound = true;
        
        // 添加图标（如果没有）
        if (!element.querySelector('.tooltip-icon')) {
            const icon = document.createElement('span');
            icon.className = 'tooltip-icon';
            icon.textContent = '?';
            element.appendChild(icon);
            element.classList.add('tooltip-trigger');
        }
        
        element.addEventListener('mouseenter', (e) => {
            if (this.timeoutId) {
                clearTimeout(this.timeoutId);
            }
            this.timeoutId = setTimeout(() => {
                this.show(tooltipKey, e);
            }, 200);
        });
        
        element.addEventListener('mouseleave', () => {
            if (this.timeoutId) {
                clearTimeout(this.timeoutId);
                this.timeoutId = null;
            }
            this.hide();
        });
        
        // 触摸设备支持
        element.addEventListener('touchstart', (e) => {
            if (this.activeTooltip === tooltipKey) {
                this.hide();
            } else {
                this.show(tooltipKey, e);
            }
        });
    }

    /**
     * 显示提示
     */
    show(tooltipKey, event) {
        const tooltip = this.tooltips[tooltipKey];
        if (!tooltip) return;
        
        this.activeTooltip = tooltipKey;
        
        // 设置内容
        let content = '';
        if (tooltip.title) {
            content += `<div class="tooltip-title">${tooltip.title}</div>`;
        }
        if (tooltip.desc) {
            content += `<div class="tooltip-desc">${tooltip.desc.replace(/\n/g, '<br>')}</div>`;
        }
        
        this.bubble.innerHTML = content;
        
        // 显示（先显示用于计算位置）
        this.bubble.style.visibility = 'hidden';
        this.bubble.style.opacity = '1';
        this.bubble.classList.add('visible');
        
        // 计算位置
        setTimeout(() => {
            this.positionBubble(event);
            this.bubble.style.visibility = 'visible';
        }, 10);
    }

    /**
     * 定位气泡
     */
    positionBubble(event) {
        const bubble = this.bubble;
        const bubbleRect = bubble.getBoundingClientRect();
        const viewportWidth = window.innerWidth;
        const viewportHeight = window.innerHeight;
        
        // 获取触发元素位置
        let triggerRect;
        if (event.target && typeof event.target.closest === 'function') {
            const trigger = event.target.closest('[data-tooltip]') || event.target;
            triggerRect = trigger.getBoundingClientRect();
        } else if (event.target && typeof event.target.getBoundingClientRect === 'function') {
            triggerRect = event.target.getBoundingClientRect();
        } else {
            // 使用鼠标位置
            triggerRect = {
                left: event.clientX - 50,
                right: event.clientX + 50,
                top: event.clientY,
                bottom: event.clientY + 10,
                width: 100,
                height: 10
            };
        }
        
        const margin = 10;
        const gap = 8;
        
        // 默认位置：元素下方居中
        let left = triggerRect.left + (triggerRect.width - bubbleRect.width) / 2;
        let top = triggerRect.bottom + gap;
        let position = 'bottom';
        
        // 边界检测
        // 左边
        if (left < margin) {
            left = margin;
        }
        // 右边
        if (left + bubbleRect.width > viewportWidth - margin) {
            left = viewportWidth - bubbleRect.width - margin;
        }
        
        // 下方放不下，尝试放在上方
        if (top + bubbleRect.height > viewportHeight - margin) {
            top = triggerRect.top - bubbleRect.height - gap;
            position = 'top';
            
            // 上方也放不下，考虑放在右边或左边
            if (top < margin) {
                // 尝试右边
                if (triggerRect.right + bubbleRect.width + gap <= viewportWidth - margin) {
                    left = triggerRect.right + gap;
                    top = triggerRect.top + (triggerRect.height - bubbleRect.height) / 2;
                } else {
                    // 左边
                    left = triggerRect.left - bubbleRect.width - gap;
                    top = triggerRect.top + (triggerRect.height - bubbleRect.height) / 2;
                }
            }
        }
        
        // 应用位置
        bubble.style.left = `${left}px`;
        bubble.style.top = `${top}px`;
        
        // 设置位置类（用于箭头方向）
        bubble.classList.remove('tooltip-top', 'tooltip-bottom', 'tooltip-left', 'tooltip-right');
        bubble.classList.add(`tooltip-${position}`);
    }

    /**
     * 隐藏提示
     */
    hide() {
        if (this.bubble) {
            this.bubble.classList.remove('visible');
        }
        this.activeTooltip = null;
    }

    /**
     * 添加自定义提示
     */
    addTooltip(key, title, description) {
        this.tooltips[key] = { title, desc: description };
    }

    /**
     * 程序化显示提示
     */
    showAt(key, x, y) {
        const fakeEvent = {
            clientX: x,
            clientY: y,
            target: null
        };
        this.show(key, fakeEvent);
    }
}

// 创建全局实例
window.tooltipManager = new TooltipManager();

// DOM加载完成后初始化
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        window.tooltipManager.init();
    });
} else {
    window.tooltipManager.init();
}

// 导出
window.TooltipManager = TooltipManager;
