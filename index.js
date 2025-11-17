// 还款记录趋势图表数据
const repaymentTrendData = {
    labels: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
    datasets: [
        {
            label: '还款金额',
            data: [850, 950, 850, 950, 950, 850, 950, 950, 850, 950, 950, 850],
            borderColor: '#2563eb',
            backgroundColor: 'rgba(37, 99, 235, 0.1)',
            borderWidth: 2,
            fill: true,
            tension: 0.4,
            pointBackgroundColor: '#2563eb',
            pointBorderColor: '#fff',
            pointBorderWidth: 2,
            pointRadius: 4,
            pointHoverRadius: 6
        }
    ]
};

// 信用评分变化数据
const creditScoreData = {
    labels: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月'],
    datasets: [
        {
            label: '信用评分',
            data: [720, 730, 725, 735, 740, 750, 745, 760, 770, 780],
            borderColor: '#10b981',
            backgroundColor: 'rgba(16, 185, 129, 0.1)',
            borderWidth: 2,
            fill: true,
            tension: 0.4,
            pointBackgroundColor: '#10b981',
            pointBorderColor: '#fff',
            pointBorderWidth: 2,
            pointRadius: 4,
            pointHoverRadius: 6
        }
    ]
};

// 初始化图表
function initCharts() {
    // 还款记录趋势图
    const repaymentChartCtx = document.getElementById('repaymentTrendChart').getContext('2d');
    window.repaymentTrendChart = new Chart(repaymentChartCtx, {
        type: 'line',
        data: repaymentTrendData,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        usePointStyle: true,
                        padding: 20
                    }
                },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    backgroundColor: 'rgba(15, 23, 42, 0.9)',
                    padding: 12,
                    borderRadius: 8,
                    titleColor: '#ffffff',
                    bodyColor: '#ffffff',
                    borderColor: 'rgba(255, 255, 255, 0.1)',
                    borderWidth: 1,
                    displayColors: true,
                    callbacks: {
                        label: function(context) {
                            return `${context.dataset.label}: ¥${context.parsed.y}`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        color: '#475569',
                        padding: 10
                    }
                },
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    },
                    ticks: {
                        color: '#475569',
                        padding: 10,
                        callback: function(value) {
                            return '¥' + value;
                        }
                    }
                }
            },
            interaction: {
                mode: 'nearest',
                axis: 'x',
                intersect: false
            }
        }
    });

    // 信用评分变化图
    const creditScoreChartCtx = document.getElementById('creditScoreChart').getContext('2d');
    window.creditScoreChart = new Chart(creditScoreChartCtx, {
        type: 'line',
        data: creditScoreData,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        usePointStyle: true,
                        padding: 20
                    }
                },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    backgroundColor: 'rgba(15, 23, 42, 0.9)',
                    padding: 12,
                    borderRadius: 8,
                    titleColor: '#ffffff',
                    bodyColor: '#ffffff',
                    borderColor: 'rgba(255, 255, 255, 0.1)',
                    borderWidth: 1,
                    displayColors: true,
                    callbacks: {
                        label: function(context) {
                            return `${context.dataset.label}: ${context.parsed.y}`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        color: '#475569',
                        padding: 10
                    }
                },
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    },
                    ticks: {
                        color: '#475569',
                        padding: 10,
                        callback: function(value) {
                            return value;
                        }
                    }
                }
            },
            interaction: {
                mode: 'nearest',
                axis: 'x',
                intersect: false
            }
        }
    });
}

// 图表时间范围切换
function setupChartFilters() {
    const chartFilter = document.querySelector('.chart-filter');
    if (chartFilter) {
        chartFilter.addEventListener('change', function() {
            const timeRange = this.value;
            updateChartData(timeRange);
        });
    }
}

// 更新图表数据
function updateChartData(timeRange) {
    // 模拟不同时间范围的数据
    let newLabels, newRepaymentData, newCreditScoreData;
    
    switch(timeRange) {
        case 'week':
            newLabels = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];
            newRepaymentData = [850, 720, 910, 680, 750, 520, 480];
            newCreditScoreData = [775, 776, 778, 777, 780, 780, 780];
            break;
        case '3months':
            newLabels = ['1月', '2月', '3月'];
            newRepaymentData = [2550, 2820, 3180];
            newCreditScoreData = [760, 772, 780];
            break;
        case '12months':
            newLabels = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'];
            newRepaymentData = [850, 720, 910, 880, 1050, 1120, 1080, 1250, 1320, 1280, 1450, 1520];
            newCreditScoreData = [750, 755, 760, 765, 770, 772, 774, 775, 776, 778, 779, 780];
            break;
        default:
            newLabels = ['1月', '2月', '3月', '4月', '5月', '6月'];
            newRepaymentData = [850, 720, 910, 880, 1050, 1120];
            newCreditScoreData = [750, 755, 760, 765, 770, 772];
    }
    
    // 更新还款记录趋势图数据
    window.repaymentTrendChart.data.labels = newLabels;
    window.repaymentTrendChart.data.datasets[0].data = newRepaymentData;
    window.repaymentTrendChart.update();
    
    // 更新信用评分变化图数据
    window.creditScoreChart.data.labels = newLabels;
    window.creditScoreChart.data.datasets[0].data = newCreditScoreData;
    window.creditScoreChart.update();
}

// 导航菜单交互
function setupMenuInteractions() {
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => {
        item.addEventListener('click', function() {
            // 移除所有活动状态
            menuItems.forEach(menuItem => menuItem.classList.remove('active'));
            // 添加当前活动状态
            this.classList.add('active');
        });
    });
}

// 按钮点击效果
function setupButtonInteractions() {
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // 防止默认行为
            e.preventDefault();
            
            // 添加点击动画
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
            
            // 处理特定按钮的逻辑
            if (this.textContent.includes('导出报告')) {
                showNotification('报告导出功能将在后续版本中实现', 'info');
            } else if (this.textContent.includes('刷新数据')) {
                refreshData();
            } else if (this.textContent.includes('查看详情')) {
                // 处理查看贷款详情按钮
                showNotification('贷款详情功能将在后续版本中实现', 'info');
            } else if (this.textContent.includes('立即还款')) {
                // 处理立即还款按钮
                const reminderItem = this.closest('.reminder-item');
                if (reminderItem) {
                    reminderItem.style.opacity = '0.5';
                    setTimeout(() => {
                        reminderItem.remove();
                        showNotification('还款操作成功', 'success');
                    }, 300);
                }
            }
        });
    });
}

// 刷新数据
function refreshData() {
    // 显示加载动画
    const refreshBtn = document.querySelector('.btn-secondary');
    const originalHTML = refreshBtn.innerHTML;
    refreshBtn.innerHTML = '<span class="loading"></span> 刷新中...';
    refreshBtn.disabled = true;
    
    // 模拟数据刷新
    setTimeout(() => {
        // 更新指标数据（根据指标类型进行不同的随机波动）
        const metricCards = document.querySelectorAll('.metric-card');
        metricCards.forEach((card, index) => {
            const metricValue = card.querySelector('.metric-value');
            const currentText = metricValue.textContent;
            
            switch(index) {
                case 0: // 可用额度
                    const currentCredit = parseInt(currentText.replace(/[^0-9]/g, ''));
                    const creditChange = Math.floor(Math.random() * 2000) - 1000;
                    const newCredit = Math.max(0, currentCredit + creditChange);
                    metricValue.textContent = `¥${newCredit.toLocaleString()}`;
                    break;
                case 1: // 待还金额
                    const currentDebt = parseInt(currentText.replace(/[^0-9]/g, ''));
                    const debtChange = Math.floor(Math.random() * 500) - 250;
                    const newDebt = Math.max(0, currentDebt + debtChange);
                    metricValue.textContent = `¥${newDebt.toLocaleString()}`;
                    break;
                case 2: // 当前期数
                    const [currentPeriod, totalPeriods] = currentText.split('/').map(Number);
                    const periodChange = Math.floor(Math.random() * 3) - 1;
                    const newPeriod = Math.max(1, Math.min(totalPeriods, currentPeriod + periodChange));
                    metricValue.textContent = `${newPeriod}/${totalPeriods}期`;
                    break;
                case 3: // 信用评分
                    const currentScore = parseInt(currentText);
                    const scoreChange = Math.floor(Math.random() * 20) - 10;
                    const newScore = Math.max(350, Math.min(850, currentScore + scoreChange));
                    metricValue.textContent = newScore;
                    break;
            }
        });
        
        // 更新图表数据
        updateChartData(document.querySelector('.chart-filter').value);
        
        // 恢复按钮状态
        refreshBtn.innerHTML = originalHTML;
        refreshBtn.disabled = false;
        
        // 显示通知
        showNotification('数据已刷新', 'success');
    }, 1500);
}

// 显示通知
function showNotification(message, type = 'info') {
    // 创建通知元素
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'danger' ? 'fa-times-circle' : type === 'warning' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
        <span>${message}</span>
        <button class="notification-close"><i class="fas fa-times"></i></button>
    `;
    
    // 添加到页面
    document.body.appendChild(notification);
    
    // 添加样式
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 12px 20px;
        background-color: ${type === 'success' ? '#10b981' : type === 'danger' ? '#ef4444' : type === 'warning' ? '#f59e0b' : '#3b82f6'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
        z-index: 1000;
        animation: slideInRight 0.3s ease;
        font-weight: 500;
    `;
    
    // 关闭按钮样式
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.style.cssText = `
        background: none;
        border: none;
        color: white;
        font-size: 16px;
        cursor: pointer;
        padding: 4px;
        opacity: 0.8;
        transition: opacity 0.2s;
    `;
    
    closeBtn.addEventListener('mouseenter', () => closeBtn.style.opacity = '1');
    closeBtn.addEventListener('mouseleave', () => closeBtn.style.opacity = '0.8');
    
    // 关闭通知
    closeBtn.addEventListener('click', () => {
        notification.remove();
    });
    
    // 自动关闭
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 3000);
}

// 添加CSS动画
function addAnimations() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes fadeIn {
            from {
                opacity: 0;
                transform: translateY(10px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        .card {
            animation: fadeIn 0.5s ease;
        }
    `;
    document.head.appendChild(style);
}

// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', function() {
    // 检查当前页面是否为登录页面
    const isLoginPage = document.querySelector('.login-body');
    
    if (isLoginPage) {
        // 初始化登录页面功能
        initLoginPage();
    } else {
        // 初始化仪表盘页面功能
        initCharts();
        setupChartFilters();
        setupMenuInteractions();
        setupButtonInteractions();
        addAnimations();
        
        // 欢迎通知
        setTimeout(() => {
            showNotification('欢迎使用金纽带小额贷款平台', 'success');
        }, 500);
    }
});

// 初始化登录页面
function initLoginPage() {
    // 表单验证
    setupLoginFormValidation();
    
    // 密码显示/隐藏切换
    setupPasswordToggle();
}

// 登录表单验证
function setupLoginFormValidation() {
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // 清除之前的错误
            clearFormErrors();
            
            // 获取表单数据
            const phone = document.getElementById('phone').value;
            const password = document.getElementById('password').value;
            
            // 验证表单
            let isValid = true;
            
            // 手机号验证
            if (!phone) {
                showFormError('phoneError', '请输入手机号');
                isValid = false;
            } else if (!/^\d{11}$/.test(phone)) {
                showFormError('phoneError', '请输入正确的手机号格式');
                isValid = false;
            }
            
            // 密码验证
            if (!password) {
                showFormError('passwordError', '请输入密码');
                isValid = false;
            } else if (password.length < 6) {
                showFormError('passwordError', '密码长度不能少于6位');
                isValid = false;
            } else if (password.length > 20) {
                showFormError('passwordError', '密码长度不能超过20位');
                isValid = false;
            }
            
            // 如果验证通过，提交表单
            if (isValid) {
                handleLogin(phone, password);
            }
        });
        
        // 输入时清除错误
        const inputs = loginForm.querySelectorAll('.form-input');
        inputs.forEach(input => {
            input.addEventListener('input', function() {
                const errorId = this.id + 'Error';
                showFormError(errorId, '');
            });
        });
    }
}

// 显示表单错误
function showFormError(errorId, message) {
    const errorElement = document.getElementById(errorId);
    if (errorElement) {
        errorElement.textContent = message;
    }
}

// 清除表单错误
function clearFormErrors() {
    const errors = document.querySelectorAll('.form-error');
    errors.forEach(error => {
        error.textContent = '';
    });
}

// 密码显示/隐藏切换
function setupPasswordToggle() {
    const passwordToggle = document.getElementById('passwordToggle');
    const passwordInput = document.getElementById('password');
    
    if (passwordToggle && passwordInput) {
        passwordToggle.addEventListener('click', function() {
            const icon = this.querySelector('i');
            
            if (passwordInput.type === 'password') {
                passwordInput.type = 'text';
                icon.classList.remove('fa-eye');
                icon.classList.add('fa-eye-slash');
            } else {
                passwordInput.type = 'password';
                icon.classList.remove('fa-eye-slash');
                icon.classList.add('fa-eye');
            }
        });
    }
}

// 处理登录逻辑
function handleLogin(phone, password) {
    // 显示登录按钮加载状态
    const loginBtn = document.querySelector('.btn-primary');
    const originalHTML = loginBtn.innerHTML;
    loginBtn.innerHTML = '<span class="loading"></span> 登录中...';
    loginBtn.disabled = true;
    
    // 模拟登录请求
    setTimeout(() => {
        // 这里可以替换为实际的登录API调用
        // 简单模拟：手机号15231090525，密码123456
        if (phone === '15231090525' && password === '123456') {
            showNotification('登录成功', 'success');
            // 跳转到仪表盘页面
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1000);
        } else {
            showNotification('手机号或密码错误', 'danger');
            // 恢复登录按钮状态
            loginBtn.innerHTML = originalHTML;
            loginBtn.disabled = false;
        }
    }, 1500);
}

// 窗口大小变化时调整图表
window.addEventListener('resize', function() {
    if (window.applicationTrendChart) {
        window.applicationTrendChart.resize();
    }
    if (window.riskDistributionChart) {
        window.riskDistributionChart.resize();
    }
});