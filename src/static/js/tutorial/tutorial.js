/**
 * 智能交互式教程系统
 * - 新手引导（首次访问触发）
 * - 可跳过、可重新打开
 * - 高亮关键元素并显示说明
 */

class InteractiveTutorial {
    constructor() {
        this.currentStep = 0;
        this.totalSteps = 0;
        this.isActive = false;
        this.overlay = null;
        this.tutorialBox = null;
        this.highlightElement = null;
        this.steps = [];
        this.onFinishCallback = null;
        
        // 检查是否是首次访问
        this.isFirstVisit = !localStorage.getItem('tutorialCompleted');
    }

    /**
     * 初始化教程步骤
     */
    initSteps(customSteps = null) {
        if (customSteps) {
            this.steps = customSteps;
        } else {
            // 默认步骤 - 根据不同页面可覆盖
            this.steps = [
                {
                    id: 'welcome',
                    title: i18n?.t('tutorial_welcome') || '欢迎使用币安趋势分析系统！',
                    description: i18n?.t('tutorial_intro') || '让我为您介绍系统的各个功能模块。',
                    highlight: null,
                    position: 'center'
                }
            ];
        }
        this.totalSteps = this.steps.length;
    }

    /**
     * 开始教程
     */
    start(onFinish = null) {
        if (this.isActive) return;
        
        this.onFinishCallback = onFinish;
        this.isActive = true;
        this.currentStep = 0;
        
        // 创建覆盖层
        this.createOverlay();
        
        // 显示第一步
        this.showStep(0);
        
        // 添加键盘事件
        document.addEventListener('keydown', this.handleKeyPress.bind(this));
    }

    /**
     * 创建覆盖层
     */
    createOverlay() {
        // 移除已存在的
        this.removeOverlay();
        
        // 创建半透明背景
        this.overlay = document.createElement('div');
        this.overlay.id = 'tutorial-overlay';
        this.overlay.className = 'tutorial-overlay';
        this.overlay.innerHTML = `
            <div class="tutorial-highlight" id="tutorial-highlight"></div>
        `;
        
        // 创建教程提示框
        this.tutorialBox = document.createElement('div');
        this.tutorialBox.id = 'tutorial-box';
        this.tutorialBox.className = 'tutorial-box';
        this.tutorialBox.innerHTML = `
            <div class="tutorial-progress">
                <span class="tutorial-step-indicator" id="tutorial-step-indicator"></span>
            </div>
            <div class="tutorial-header">
                <h3 class="tutorial-title" id="tutorial-title"></h3>
                <button class="tutorial-close" id="tutorial-close">×</button>
            </div>
            <div class="tutorial-content" id="tutorial-content"></div>
            <div class="tutorial-highlight-note" id="tutorial-highlight-note"></div>
            <div class="tutorial-footer">
                <button class="tutorial-btn tutorial-btn-skip" id="tutorial-skip">
                    ${i18n?.t('tutorial_skip') || '跳过'}
                </button>
                <div class="tutorial-nav-buttons">
                    <button class="tutorial-btn tutorial-btn-prev" id="tutorial-prev">
                        ← ${i18n?.t('tutorial_prev') || '上一步'}
                    </button>
                    <button class="tutorial-btn tutorial-btn-next" id="tutorial-next">
                        ${i18n?.t('tutorial_next') || '下一步'} →
                    </button>
                </div>
            </div>
        `;
        
        document.body.appendChild(this.overlay);
        document.body.appendChild(this.tutorialBox);
        
        // 绑定事件
        this.bindEvents();
        
        // 禁止背景滚动
        document.body.style.overflow = 'hidden';
    }

    /**
     * 移除覆盖层
     */
    removeOverlay() {
        if (this.overlay) {
            this.overlay.remove();
            this.overlay = null;
        }
        if (this.tutorialBox) {
            this.tutorialBox.remove();
            this.tutorialBox = null;
        }
        if (this.highlightElement) {
            this.highlightElement.style.zIndex = '';
            this.highlightElement = null;
        }
        document.body.style.overflow = '';
    }

    /**
     * 绑定按钮事件
     */
    bindEvents() {
        document.getElementById('tutorial-close').addEventListener('click', () => this.skip());
        document.getElementById('tutorial-skip').addEventListener('click', () => this.skip());
        document.getElementById('tutorial-prev').addEventListener('click', () => this.prev());
        document.getElementById('tutorial-next').addEventListener('click', () => this.next());
    }

    /**
     * 显示特定步骤
     */
    showStep(stepIndex) {
        if (stepIndex < 0 || stepIndex >= this.totalSteps) return;
        
        this.currentStep = stepIndex;
        const step = this.steps[stepIndex];
        
        // 更新进度指示器
        const indicator = document.getElementById('tutorial-step-indicator');
        if (indicator) {
            indicator.textContent = `${stepIndex + 1} / ${this.totalSteps}`;
        }
        
        // 更新标题和内容
        document.getElementById('tutorial-title').textContent = step.title;
        document.getElementById('tutorial-content').textContent = step.description;
        
        // 更新高亮说明
        const highlightNote = document.getElementById('tutorial-highlight-note');
        if (step.highlightNote) {
            highlightNote.innerHTML = `<span class="highlight-bullet">💡</span> ${step.highlightNote}`;
            highlightNote.style.display = 'block';
        } else {
            highlightNote.style.display = 'none';
        }
        
        // 更新导航按钮状态
        this.updateNavButtons();
        
        // 高亮目标元素
        this.highlightTarget(step);
    }

    /**
     * 高亮目标元素
     */
    highlightTarget(step) {
        const highlightEl = document.getElementById('tutorial-highlight');
        
        // 重置之前的高亮
        if (this.highlightElement) {
            this.highlightElement.style.zIndex = '';
            this.highlightElement = null;
        }
        
        if (!step.highlight) {
            // 居中显示
            highlightEl.style.display = 'none';
            this.centerTutorialBox();
            return;
        }
        
        // 查找目标元素
        const target = document.querySelector(step.highlight);
        if (!target) {
            highlightEl.style.display = 'none';
            this.centerTutorialBox();
            return;
        }
        
        // 滚动到可见区域
        target.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });
        
        // 获取元素位置
        setTimeout(() => {
            const rect = target.getBoundingClientRect();
            const padding = 8;
            
            // 设置高亮区域
            highlightEl.style.display = 'block';
            highlightEl.style.top = `${rect.top - padding}px`;
            highlightEl.style.left = `${rect.left - padding}px`;
            highlightEl.style.width = `${rect.width + padding * 2}px`;
            highlightEl.style.height = `${rect.height + padding * 2}px`;
            
            // 提升目标元素层级
            target.style.zIndex = '1001';
            this.highlightElement = target;
            
            // 定位教程框
            this.positionTutorialBox(rect, step.position || 'bottom');
        }, 300);
    }

    /**
     * 定位教程框
     */
    positionTutorialBox(targetRect, position) {
        const box = this.tutorialBox;
        const boxWidth = 380;
        const boxHeight = 280;
        const margin = 20;
        const gap = 15;
        
        let left, top;
        
        switch (position) {
            case 'top':
                top = targetRect.top - boxHeight - gap;
                left = targetRect.left + (targetRect.width - boxWidth) / 2;
                break;
            case 'bottom':
                top = targetRect.bottom + gap;
                left = targetRect.left + (targetRect.width - boxWidth) / 2;
                break;
            case 'left':
                left = targetRect.left - boxWidth - gap;
                top = targetRect.top + (targetRect.height - boxHeight) / 2;
                break;
            case 'right':
                left = targetRect.right + gap;
                top = targetRect.top + (targetRect.height - boxHeight) / 2;
                break;
            default:
                // 默认底部
                top = targetRect.bottom + gap;
                left = targetRect.left + (targetRect.width - boxWidth) / 2;
        }
        
        // 边界检测
        const viewportWidth = window.innerWidth;
        const viewportHeight = window.innerHeight;
        
        if (left < margin) left = margin;
        if (left + boxWidth > viewportWidth - margin) left = viewportWidth - boxWidth - margin;
        if (top < margin) top = margin;
        if (top + boxHeight > viewportHeight - margin) {
            // 如果下方放不下，放在上方
            top = targetRect.top - boxHeight - gap;
            if (top < margin) top = margin;
        }
        
        box.style.left = `${left}px`;
        box.style.top = `${top}px`;
        box.style.transform = 'none';
    }

    /**
     * 居中显示教程框
     */
    centerTutorialBox() {
        const box = this.tutorialBox;
        box.style.left = '50%';
        box.style.top = '50%';
        box.style.transform = 'translate(-50%, -50%)';
    }

    /**
     * 更新导航按钮状态
     */
    updateNavButtons() {
        const prevBtn = document.getElementById('tutorial-prev');
        const nextBtn = document.getElementById('tutorial-next');
        const skipBtn = document.getElementById('tutorial-skip');
        
        // 上一步
        prevBtn.style.visibility = this.currentStep === 0 ? 'hidden' : 'visible';
        
        // 下一步/完成
        if (this.currentStep === this.totalSteps - 1) {
            nextBtn.textContent = i18n?.t('tutorial_finish') || '完成 ✓';
            nextBtn.classList.add('tutorial-btn-finish');
        } else {
            nextBtn.textContent = `${i18n?.t('tutorial_next') || '下一步'} →`;
            nextBtn.classList.remove('tutorial-btn-finish');
        }
        
        // 跳过按钮（最后一步不显示）
        skipBtn.style.display = this.currentStep === this.totalSteps - 1 ? 'none' : 'inline-block';
    }

    /**
     * 下一步
     */
    next() {
        if (this.currentStep === this.totalSteps - 1) {
            this.finish();
        } else {
            this.showStep(this.currentStep + 1);
        }
    }

    /**
     * 上一步
     */
    prev() {
        if (this.currentStep > 0) {
            this.showStep(this.currentStep - 1);
        }
    }

    /**
     * 跳过
     */
    skip() {
        this.finish();
    }

    /**
     * 完成
     */
    finish() {
        this.isActive = false;
        this.removeOverlay();
        
        // 标记教程已完成
        localStorage.setItem('tutorialCompleted', 'true');
        localStorage.setItem('tutorialCompletedAt', new Date().toISOString());
        
        // 移除键盘事件
        document.removeEventListener('keydown', this.handleKeyPress.bind(this));
        
        // 回调
        if (this.onFinishCallback) {
            this.onFinishCallback();
        }
    }

    /**
     * 重新开始教程
     */
    restart() {
        localStorage.removeItem('tutorialCompleted');
        localStorage.removeItem('tutorialCompletedAt');
        this.start();
    }

    /**
     * 键盘事件处理
     */
    handleKeyPress(e) {
        if (!this.isActive) return;
        
        switch (e.key) {
            case 'ArrowRight':
            case 'Enter':
                this.next();
                break;
            case 'ArrowLeft':
                this.prev();
                break;
            case 'Escape':
                this.skip();
                break;
        }
    }

    /**
     * 检查是否应该显示教程
     */
    shouldShow() {
        return this.isFirstVisit;
    }
}

// 页面特定的教程步骤定义
const TutorialSteps = {
    // 首页/趋势面板教程
    index: [
        {
            id: 'welcome',
            title: i18n?.t('tutorial_welcome') || '欢迎使用币安趋势分析系统！',
            description: i18n?.t('tutorial_intro') || '让我为您介绍系统的各个功能模块。使用方向键或按钮导航，按ESC可跳过。',
            highlight: null,
            position: 'center'
        },
        {
            id: 'fng',
            title: i18n?.t('tutorial_step4_title') || '恐惧贪婪指数',
            description: i18n?.t('tutorial_step4_desc') || '这个指数反映整体市场情绪，范围0-100。极度恐惧可能是买入时机，极度贪婪需警惕回调。',
            highlight: '.fng-section',
            position: 'bottom',
            highlightNote: i18n?.t('tutorial_step4_highlight') || '红色 = 恐惧，绿色 = 贪婪，是很好的反向指标'
        },
        {
            id: 'trend-panel',
            title: i18n?.t('tutorial_step1_title') || '趋势面板',
            description: i18n?.t('tutorial_step1_desc') || '这是系统的核心区域。每个卡片显示一个交易对的实时分析数据，包括当前价格、24h涨跌幅。',
            highlight: '.symbol-card',
            position: 'top',
            highlightNote: i18n?.t('tutorial_step1_highlight') || '绿色 = 看涨，红色 = 看跌，灰色 = 观望'
        },
        {
            id: 'intervals',
            title: '多周期分析',
            description: '每个交易对包含5个时间周期的独立分析：5分钟、30分钟、1小时、4小时、日线。',
            highlight: '.intervals-grid',
            position: 'bottom',
            highlightNote: '不同周期可能给出不同方向，大周期更可靠'
        },
        {
            id: 'resonance',
            title: i18n?.t('tutorial_step2_title') || '多周期共振',
            description: i18n?.t('tutorial_step2_desc') || '当多个周期同时看涨或看跌时，形成"共振"，这是最可靠的交易信号。',
            highlight: '.resonance-box',
            position: 'bottom',
            highlightNote: i18n?.t('tutorial_step2_highlight') || '"完全共振"是最强信号，所有周期方向一致'
        },
        {
            id: 'advice',
            title: i18n?.t('tutorial_step3_title') || '交易建议',
            description: i18n?.t('tutorial_step3_desc') || '基于多指标分析生成的智能交易建议，包含入场价、止损价、止盈位和杠杆建议。',
            highlight: '.advice-box',
            position: 'top',
            highlightNote: i18n?.t('tutorial_step3_highlight') || '可切换不同周期查看对应建议'
        },
        {
            id: 'navigation',
            title: '导航菜单',
            description: '顶部导航栏可以切换不同功能页面：K线图表、准确率统计、热力图仪表盘等。',
            highlight: '.header .nav, .header > div > a',
            position: 'bottom',
            highlightNote: '点击"K线图表"查看详细技术分析'
        },
        {
            id: 'language',
            title: '多语言支持',
            description: '系统支持中英文切换。您可以随时在设置中切换语言。',
            highlight: '#lang-switcher, .lang-switcher',
            position: 'bottom',
            highlightNote: '点击语言按钮切换中英文'
        },
        {
            id: 'finish',
            title: '教程完成！',
            description: '您已了解系统的主要功能。可以随时点击"新手教程"按钮重新查看。现在开始探索吧！',
            highlight: null,
            position: 'center'
        }
    ],
    
    // K线图表页面教程
    chart: [
        {
            id: 'welcome',
            title: 'K线图表教程',
            description: '欢迎使用专业K线图表！这里支持多种技术分析工具。',
            highlight: null,
            position: 'center'
        },
        {
            id: 'controls',
            title: '控制面板',
            description: '使用顶部控制栏选择交易对、时间周期，以及切换各种技术指标显示。',
            highlight: '.controls',
            position: 'bottom',
            highlightNote: '可以同时显示MA均线、布林带、成交量等'
        },
        {
            id: 'chart-area',
            title: 'K线图',
            description: '这是主图表区域。使用鼠标滚轮缩放，拖拽平移。十字光标显示详细价格信息。',
            highlight: '#chart',
            position: 'right',
            highlightNote: '绿色K线 = 上涨，红色K线 = 下跌'
        },
        {
            id: 'info-panel',
            title: '信息面板',
            description: '右侧面板显示当前价格、识别到的K线形态、支撑位和阻力位。',
            highlight: '.info-panel',
            position: 'left',
            highlightNote: '鼠标悬停在形态标签上可查看详细说明'
        }
    ],
    
    // 准确率页面教程
    accuracy: [
        {
            id: 'welcome',
            title: '准确率统计',
            description: '这个页面显示系统历史预测的准确率统计。',
            highlight: null,
            position: 'center'
        },
        {
            id: 'overall',
            title: '总体准确率',
            description: '顶部卡片显示总体预测准确率。系统会自动记录每次预测，并在对应周期后验证结果。',
            highlight: '.overall-card',
            position: 'bottom',
            highlightNote: '准确率 >60% 为良好'
        },
        {
            id: 'stats',
            title: '详细统计',
            description: '可以按时间周期和置信度级别查看细分统计。高置信度预测通常准确率更高。',
            highlight: '.stats-grid',
            position: 'top',
            highlightNote: '关注高置信度预测的表现'
        }
    ],
    
    // 热力图页面教程
    heatmap: [
        {
            id: 'welcome',
            title: '热力图仪表盘',
            description: '这个页面通过热力图可视化多维度数据，帮助您快速把握市场全貌。',
            highlight: null,
            position: 'center'
        },
        {
            id: 'performance',
            title: '交易对性能热力图',
            description: '横向比较各交易对在不同周期的表现，绿色表示强势，红色表示弱势。',
            highlight: '#performance-heatmap',
            position: 'bottom',
            highlightNote: '一眼看出哪个交易对最强/最弱'
        },
        {
            id: 'indicator',
            title: '指标强度热力图',
            description: '查看各技术指标的当前状态强度，帮助识别超买超卖区域。',
            highlight: '#indicator-heatmap',
            position: 'bottom',
            highlightNote: 'RSI、MACD、成交量等指标综合展示'
        },
        {
            id: 'correlation',
            title: '相关性矩阵',
            description: '显示各交易对之间的价格相关性，用于分散投资或配对交易策略。',
            highlight: '#correlation-matrix',
            position: 'top',
            highlightNote: '正相关 = 一起涨跌，负相关 = 反向运动'
        }
    ]
};

// 导出
window.InteractiveTutorial = InteractiveTutorial;
window.TutorialSteps = TutorialSteps;
