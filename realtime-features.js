// Real-time Features for WealthFlow Pro
// Enhanced functionality for competitive market positioning

class RealTimeFeatures {
    constructor(app) {
        this.app = app;
        this.websocket = null;
        this.connectionStatus = 'disconnected';
        this.syncStatus = 'syncing';
        this.liveUsers = 0;
        this.lastUpdateTime = new Date();
        this.marketData = {};
        this.notifications = [];
        this.collaborators = [];
        this.realTimeUpdates = [];
        
        this.init();
    }

    init() {
        this.setupWebSocket();
        this.initializePushNotifications();
        this.setupRealTimeUpdates();
        this.initializeMarketData();
        this.setupCollaboration();
        this.setupGamification();
        this.setupAIPredictions();
        this.setupOfflineCapability();
        this.setupSecurityFeatures();
    }

    // WebSocket Connection for Real-time Updates
    setupWebSocket() {
        try {
            // Simulate WebSocket connection for demo
            this.websocket = {
                send: (data) => {
                    console.log('WebSocket data sent:', data);
                    // Simulate server response
                    setTimeout(() => {
                        this.handleWebSocketMessage({
                            type: 'update',
                            data: data,
                            timestamp: new Date().toISOString()
                        });
                    }, 100);
                },
                close: () => {
                    this.connectionStatus = 'disconnected';
                    this.updateConnectionStatus();
                }
            };
            
            this.connectionStatus = 'connected';
            this.updateConnectionStatus();
            
            // Simulate real-time data updates
            setInterval(() => {
                this.simulateRealTimeUpdates();
            }, 3000);
            
        } catch (error) {
            console.error('WebSocket connection failed:', error);
            this.connectionStatus = 'failed';
            this.updateConnectionStatus();
        }
    }

    handleWebSocketMessage(message) {
        switch (message.type) {
            case 'update':
                this.handleRealTimeUpdate(message.data);
                break;
            case 'notification':
                this.showPushNotification(message.data);
                break;
            case 'market_data':
                this.updateMarketData(message.data);
                break;
            case 'collaboration':
                this.handleCollaborationUpdate(message.data);
                break;
            case 'sync':
                this.handleSyncUpdate(message.data);
                break;
            case 'gamification':
                this.handleGamificationUpdate(message.data);
                break;
        }
    }

    // Real-time Market Data Integration
    initializeMarketData() {
        this.updateMarketData();
        setInterval(() => {
            this.updateMarketData();
        }, 5000); // Update every 5 seconds
    }

    updateMarketData() {
        // Simulate real-time market data
        const mockMarketData = {
            stocks: {
                'NIFTY50': { 
                    price: 19500 + Math.random() * 200, 
                    change: (Math.random() - 0.5) * 2,
                    volume: Math.floor(Math.random() * 1000000)
                },
                'SENSEX': { 
                    price: 65000 + Math.random() * 500, 
                    change: (Math.random() - 0.5) * 1.5,
                    volume: Math.floor(Math.random() * 2000000)
                },
                'HDFC': { 
                    price: 1600 + Math.random() * 50, 
                    change: (Math.random() - 0.5) * 3,
                    volume: Math.floor(Math.random() * 500000)
                },
                'TCS': { 
                    price: 3800 + Math.random() * 100, 
                    change: (Math.random() - 0.5) * 2.5,
                    volume: Math.floor(Math.random() * 800000)
                }
            },
            crypto: {
                'BTC': { 
                    price: 45000 + Math.random() * 2000, 
                    change: (Math.random() - 0.5) * 5,
                    volume: Math.floor(Math.random() * 50000000)
                },
                'ETH': { 
                    price: 2800 + Math.random() * 200, 
                    change: (Math.random() - 0.5) * 4,
                    volume: Math.floor(Math.random() * 30000000)
                },
                'BNB': { 
                    price: 320 + Math.random() * 20, 
                    change: (Math.random() - 0.5) * 6,
                    volume: Math.floor(Math.random() * 10000000)
                }
            },
            forex: {
                'USD/INR': { 
                    rate: 83.5 + Math.random() * 0.5, 
                    change: (Math.random() - 0.5) * 0.1,
                    volume: Math.floor(Math.random() * 1000000000)
                },
                'EUR/INR': { 
                    rate: 91.2 + Math.random() * 0.8, 
                    change: (Math.random() - 0.5) * 0.15,
                    volume: Math.floor(Math.random() * 500000000)
                }
            }
        };
        
        this.marketData = { ...this.marketData, ...mockMarketData, lastUpdate: new Date() };
        this.updateMarketDataDisplay();
        this.updateInvestmentPortfolio();
    }

    updateMarketDataDisplay() {
        // Update stock market data
        const stockContainer = document.getElementById('stockMarketData');
        if (stockContainer) {
            let html = '';
            Object.entries(this.marketData.stocks).forEach(([symbol, data]) => {
                const changeClass = data.change >= 0 ? 'positive' : 'negative';
                html += `
                    <div class="market-item">
                        <div class="market-symbol">${symbol}</div>
                        <div class="market-price">₹${data.price.toFixed(2)}</div>
                        <div class="market-change ${changeClass}">
                            ${data.change >= 0 ? '+' : ''}${data.change.toFixed(2)}%
                        </div>
                        <div class="market-volume">${this.formatVolume(data.volume)}</div>
                    </div>
                `;
            });
            stockContainer.innerHTML = html;
        }

        // Update crypto market data
        const cryptoContainer = document.getElementById('cryptoMarketData');
        if (cryptoContainer) {
            let html = '';
            Object.entries(this.marketData.crypto).forEach(([symbol, data]) => {
                const changeClass = data.change >= 0 ? 'positive' : 'negative';
                html += `
                    <div class="market-item">
                        <div class="market-symbol">${symbol}</div>
                        <div class="market-price">₹${data.price.toFixed(2)}</div>
                        <div class="market-change ${changeClass}">
                            ${data.change >= 0 ? '+' : ''}${data.change.toFixed(2)}%
                        </div>
                        <div class="market-volume">${this.formatVolume(data.volume)}</div>
                    </div>
                `;
            });
            cryptoContainer.innerHTML = html;
        }

        // Update forex market data
        const forexContainer = document.getElementById('forexMarketData');
        if (forexContainer) {
            let html = '';
            Object.entries(this.marketData.forex).forEach(([pair, data]) => {
                const changeClass = data.change >= 0 ? 'positive' : 'negative';
                html += `
                    <div class="market-item">
                        <div class="market-symbol">${pair}</div>
                        <div class="market-price">${data.rate.toFixed(4)}</div>
                        <div class="market-change ${changeClass}">
                            ${data.change >= 0 ? '+' : ''}${data.change.toFixed(3)}%
                        </div>
                        <div class="market-volume">${this.formatVolume(data.volume)}</div>
                    </div>
                `;
            });
            forexContainer.innerHTML = html;
        }
    }

    formatVolume(volume) {
        if (volume >= 1000000000) {
            return (volume / 1000000000).toFixed(1) + 'B';
        } else if (volume >= 1000000) {
            return (volume / 1000000).toFixed(1) + 'M';
        } else if (volume >= 1000) {
            return (volume / 1000).toFixed(1) + 'K';
        }
        return volume.toString();
    }

    // Push Notifications
    initializePushNotifications() {
        if ('Notification' in window) {
            if (Notification.permission === 'default') {
                this.requestNotificationPermission();
            } else if (Notification.permission === 'granted') {
                this.setupNotificationListeners();
            }
        }
    }

    requestNotificationPermission() {
        const enableBtn = document.getElementById('enableNotifications');
        if (enableBtn) {
            enableBtn.addEventListener('click', () => {
                Notification.requestPermission().then(permission => {
                    if (permission === 'granted') {
                        this.setupNotificationListeners();
                        this.app.showNotification('Push notifications enabled!', 'success');
                        enableBtn.textContent = 'Notifications Enabled';
                        enableBtn.disabled = true;
                    }
                });
            });
        }
    }

    setupNotificationListeners() {
        // Monitor spending alerts
        this.app.transactions.forEach(transaction => {
            if (transaction.type === 'expense' && transaction.amount > 5000) {
                this.sendPushNotification('High Spending Alert', `You spent ₹${transaction.amount} on ${transaction.description}`);
            }
        });
        
        // Budget warnings
        const monthlyBudget = this.app.budgets.monthly || 0;
        const currentExpenses = this.app.calculateTotalExpenses();
        if (monthlyBudget > 0 && currentExpenses > monthlyBudget * 0.8) {
            this.sendPushNotification('Budget Warning', 'You\'re approaching your monthly budget limit!');
        }
    }

    sendPushNotification(title, message) {
        if (Notification.permission === 'granted') {
            new Notification(title, {
                body: message,
                icon: '/favicon.ico',
                badge: '/favicon.ico',
                tag: 'wealthflow-notification',
                requireInteraction: false,
                silent: false
            });
        }
    }

    // Real-time Collaboration
    setupCollaboration() {
        this.collaborators = [
            { id: 'user1', name: 'You', role: 'admin', status: 'online', lastActive: new Date() },
            { id: 'user2', name: 'Spouse', role: 'editor', status: 'online', lastActive: new Date() },
            { id: 'user3', name: 'Child', role: 'viewer', status: 'away', lastActive: new Date(Date.now() - 300000) }
        ];
        
        this.renderCollaborationFeatures();
    }

    renderCollaborationFeatures() {
        const collaborationContainer = document.getElementById('collaborationFeatures');
        if (!collaborationContainer) return;
        
        let html = `
            <div class="collaboration-overview">
                <div class="family-members">
                    <h4>Family Members</h4>
                    ${this.collaborators.map(member => `
                        <div class="family-member">
                            <div class="member-avatar">
                                <i class="fas fa-user"></i>
                                <div class="status-indicator ${member.status}"></div>
                            </div>
                            <div class="member-info">
                                <span class="member-name">${member.name}</span>
                                <span class="member-role">${member.role}</span>
                                <span class="member-status">${member.status}</span>
                            </div>
                            <div class="member-actions">
                                <button class="btn btn-sm btn-secondary">
                                    <i class="fas fa-edit"></i>
                                </button>
                                <button class="btn btn-sm btn-danger">
                                    <i class="fas fa-trash"></i>
                                </button>
                            </div>
                        </div>
                    `).join('')}
                </div>
                
                <div class="shared-accounts">
                    <h4>Shared Accounts</h4>
                    <div class="account-list">
                        <div class="shared-account">
                            <div class="account-info">
                                <h5>Family Account</h5>
                                <p>Shared budget and expenses</p>
                            </div>
                            <div class="account-balance">
                                <span class="balance-amount">₹25,000</span>
                                <span class="balance-label">Available</span>
                            </div>
                            <div class="account-actions">
                                <button class="btn btn-sm btn-primary">View Details</button>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="activity-feed">
                    <h4>Recent Activity</h4>
                    <div class="activity-list">
                        <div class="activity-item">
                            <div class="activity-icon">
                                <i class="fas fa-plus"></i>
                            </div>
                            <div class="activity-content">
                                <span class="activity-user">Spouse</span>
                                <span class="activity-action">added a transaction</span>
                                <span class="activity-time">2 minutes ago</span>
                            </div>
                        </div>
                        <div class="activity-item">
                            <div class="activity-icon">
                                <i class="fas fa-bullseye"></i>
                            </div>
                            <div class="activity-content">
                                <span class="activity-user">You</span>
                                <span class="activity-action">updated budget</span>
                                <span class="activity-time">5 minutes ago</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        collaborationContainer.innerHTML = html;
    }

    // Gamification System
    setupGamification() {
        this.gamification = {
            points: 0,
            level: 1,
            achievements: [],
            streaks: { daily: 0, weekly: 0, monthly: 0 },
            rewards: [],
            badges: []
        };
        
        this.calculateGamificationPoints();
        this.checkAchievements();
        this.renderGamification();
    }

    calculateGamificationPoints() {
        let points = 0;
        
        // Points for transactions
        points += this.app.transactions.length * 10;
        
        // Points for savings
        const savingsRate = this.app.calculateSavingsRate();
        points += savingsRate * 50;
        
        // Points for goals achieved
        points += this.app.goals.filter(g => g.currentAmount >= g.targetAmount).length * 200;
        
        // Points for consistent tracking
        const daysTracked = this.calculateDaysTracked();
        points += daysTracked * 5;
        
        this.gamification.points = points;
        this.gamification.level = Math.floor(points / 1000) + 1;
    }

    calculateDaysTracked() {
        const uniqueDates = new Set(this.app.transactions.map(t => t.date));
        return uniqueDates.size;
    }

    checkAchievements() {
        this.gamification.achievements = [];
        
        // First transaction
        if (this.app.transactions.length >= 1) {
            this.gamification.achievements.push({
                id: 'first_transaction',
                name: 'First Step',
                description: 'Added your first transaction',
                icon: 'fa-star',
                unlocked: true,
                points: 50
            });
        }
        
        // 10 transactions
        if (this.app.transactions.length >= 10) {
            this.gamification.achievements.push({
                id: 'ten_transactions',
                name: 'Getting Started',
                description: 'Added 10 transactions',
                icon: 'fa-list',
                unlocked: true,
                points: 100
            });
        }
        
        // 20% savings rate
        if (this.app.calculateSavingsRate() >= 20) {
            this.gamification.achievements.push({
                id: 'savings_master',
                name: 'Savings Master',
                description: 'Achieved 20% savings rate',
                icon: 'fa-piggy-bank',
                unlocked: true,
                points: 200
            });
        }
        
        // Budget set
        if (this.app.budgets.monthly > 0) {
            this.gamification.achievements.push({
                id: 'budget_setter',
                name: 'Budget Setter',
                description: 'Set your first monthly budget',
                icon: 'fa-bullseye',
                unlocked: true,
                points: 150
            });
        }
    }

    renderGamification() {
        const gamificationContainer = document.getElementById('gamification');
        if (!gamificationContainer) return;
        
        const nextLevelExp = this.gamification.level * 1000;
        const progress = (this.gamification.points % 1000) / 1000 * 100;
        
        let html = `
            <div class="gamification-overview">
                <div class="level-card">
                    <div class="level-info">
                        <h3>Level ${this.gamification.level}</h3>
                        <div class="experience-bar">
                            <div class="experience-fill" style="width: ${progress}%"></div>
                        </div>
                        <span>${this.gamification.points} / ${nextLevelExp} XP</span>
                    </div>
                    <div class="points-display">
                        <span class="points">${this.gamification.points}</span>
                        <span class="label">Points</span>
                    </div>
                </div>
                
                <div class="achievements-section">
                    <h4>Achievements (${this.gamification.achievements.length})</h4>
                    <div class="achievements-grid">
                        ${this.gamification.achievements.map(achievement => `
                            <div class="achievement ${achievement.unlocked ? 'unlocked' : 'locked'}">
                                <i class="fas ${achievement.icon}"></i>
                                <div class="achievement-info">
                                    <span class="achievement-name">${achievement.name}</span>
                                    <span class="achievement-desc">${achievement.description}</span>
                                    <span class="achievement-points">+${achievement.points} pts</span>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                <div class="streaks-section">
                    <h4>Streaks</h4>
                    <div class="streaks-grid">
                        <div class="streak-item">
                            <span class="streak-count">${this.gamification.streaks.daily}</span>
                            <span class="streak-label">Days</span>
                        </div>
                        <div class="streak-item">
                            <span class="streak-count">${this.gamification.streaks.weekly}</span>
                            <span class="streak-label">Weeks</span>
                        </div>
                        <div class="streak-item">
                            <span class="streak-count">${this.gamification.streaks.monthly}</span>
                            <span class="streak-label">Months</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        gamificationContainer.innerHTML = html;
    }

    // AI Predictions
    setupAIPredictions() {
        this.aiPredictions = {
            spendingForecast: this.generateSpendingForecast(),
            budgetRecommendations: this.generateBudgetRecommendations(),
            investmentSuggestions: this.generateInvestmentSuggestions(),
            riskAnalysis: this.analyzeRiskProfile(),
            personalizedInsights: this.generatePersonalizedInsights()
        };
        
        this.renderAIPredictions();
    }

    generateSpendingForecast() {
        const historicalData = this.app.transactions
            .filter(t => t.type === 'expense')
            .slice(-30);
        
        const dailyAverage = historicalData.reduce((sum, t) => sum + t.amount, 0) / 30;
        const trend = this.calculateSpendingTrend();
        
        return {
            nextWeek: dailyAverage * 7 * (1 + trend),
            nextMonth: dailyAverage * 30 * (1 + trend),
            nextQuarter: dailyAverage * 90 * (1 + trend),
            confidence: 0.85,
            factors: ['seasonal patterns', 'income changes', 'lifestyle changes']
        };
    }

    calculateSpendingTrend() {
        const currentMonth = this.app.calculateTotalExpenses();
        const lastMonth = this.app.transactions
            .filter(t => t.type === 'expense' && new Date(t.date).getMonth() === new Date().getMonth() - 1)
            .reduce((sum, t) => sum + t.amount, 0);
        
        if (lastMonth === 0) return 0;
        return (currentMonth - lastMonth) / lastMonth;
    }

    generateBudgetRecommendations() {
        const totalIncome = this.app.calculateTotalIncome();
        return {
            'Housing': Math.min(totalIncome * 0.3, 30000),
            'Food & Dining': Math.min(totalIncome * 0.15, 15000),
            'Transportation': Math.min(totalIncome * 0.1, 10000),
            'Entertainment': Math.min(totalIncome * 0.05, 5000),
            'Healthcare': Math.min(totalIncome * 0.1, 10000),
            'Savings': Math.max(totalIncome * 0.2, 10000),
            'Emergency Fund': Math.max(totalIncome * 0.1, 5000)
        };
    }

    generateInvestmentSuggestions() {
        const riskProfile = this.analyzeRiskProfile();
        
        return {
            recommendedAllocation: {
                stocks: riskProfile.score > 7 ? 60 : 40,
                bonds: riskProfile.score > 7 ? 20 : 40,
                realEstate: 10,
                crypto: riskProfile.score > 8 ? 10 : 0
            },
            specificRecommendations: [
                {
                    type: 'stock',
                    name: 'NIFTY 50 ETF',
                    allocation: '30%',
                    reason: 'Diversified exposure to top 50 Indian companies'
                },
                {
                    type: 'bond',
                    name: 'Government Securities',
                    allocation: '20%',
                    reason: 'Stable returns with low risk'
                }
            ]
        };
    }

    analyzeRiskProfile() {
        const age = 30; // Simulated age
        const income = this.app.calculateTotalIncome();
        const expenses = this.app.calculateTotalExpenses();
        const savings = income - expenses;
        const investmentRatio = this.app.calculateInvestmentRatio();
        
        let riskScore = 5; // Base score
        
        // Age factor
        if (age < 30) riskScore += 2;
        else if (age < 50) riskScore += 1;
        else riskScore -= 1;
        
        // Income stability
        if (income > 100000) riskScore += 1;
        if (savings > income * 0.3) riskScore += 1;
        
        // Investment experience
        if (investmentRatio > 0.2) riskScore += 1;
        
        return {
            score: Math.min(riskScore, 10),
            profile: riskScore > 7 ? 'Aggressive' : riskScore > 4 ? 'Moderate' : 'Conservative',
            recommendations: this.getRiskBasedRecommendations(riskScore)
        };
    }

    getRiskBasedRecommendations(riskScore) {
        if (riskScore > 7) {
            return [
                'Consider high-growth stocks',
                'Explore cryptocurrency investments',
                'Look into international markets'
            ];
        } else if (riskScore > 4) {
            return [
                'Balance stocks and bonds',
                'Consider index funds',
                'Start with mutual funds'
            ];
        } else {
            return [
                'Focus on government bonds',
                'Consider fixed deposits',
                'Build emergency fund first'
            ];
        }
    }

    generatePersonalizedInsights() {
        const insights = [];
        
        // Spending pattern insights
        const topCategory = this.app.getTopSpendingCategory();
        if (topCategory) {
            insights.push({
                type: 'spending_pattern',
                title: 'Your Top Spending Category',
                message: `${topCategory.category} accounts for ${topCategory.percentage}% of your expenses`,
                action: 'Consider setting a budget for this category',
                priority: 'medium'
            });
        }
        
        // Savings insights
        const savingsRate = this.app.calculateSavingsRate();
        if (savingsRate < 20) {
            insights.push({
                type: 'savings_goal',
                title: 'Boost Your Savings',
                message: `Your savings rate is ${savingsRate.toFixed(1)}%. Aim for 20% or higher.`,
                action: 'Review your expenses and identify areas to cut back',
                priority: 'high'
            });
        }
        
        return insights;
    }

    renderAIPredictions() {
        const predictionsContainer = document.getElementById('aiPredictions');
        if (!predictionsContainer) return;
        
        let html = `
            <div class="ai-predictions-grid">
                <div class="prediction-card">
                    <h4>Spending Forecast</h4>
                    <div class="forecast-data">
                        <div class="forecast-item">
                            <span>Next Week</span>
                            <span>₹${this.aiPredictions.spendingForecast.nextWeek.toFixed(2)}</span>
                        </div>
                        <div class="forecast-item">
                            <span>Next Month</span>
                            <span>₹${this.aiPredictions.spendingForecast.nextMonth.toFixed(2)}</span>
                        </div>
                        <div class="forecast-item">
                            <span>Confidence</span>
                            <span>${(this.aiPredictions.spendingForecast.confidence * 100).toFixed(0)}%</span>
                        </div>
                    </div>
                </div>
                
                <div class="prediction-card">
                    <h4>Investment Suggestions</h4>
                    <div class="allocation-chart">
                        ${Object.entries(this.aiPredictions.investmentSuggestions.recommendedAllocation).map(([asset, percentage]) => `
                            <div class="allocation-item">
                                <span>${asset}</span>
                                <div class="allocation-bar">
                                    <div class="allocation-fill" style="width: ${percentage}%"></div>
                                </div>
                                <span>${percentage}%</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                <div class="prediction-card">
                    <h4>Risk Analysis</h4>
                    <div class="risk-profile">
                        <div class="risk-score">
                            <span class="score">${this.aiPredictions.riskAnalysis.score}/10</span>
                            <span class="profile">${this.aiPredictions.riskAnalysis.profile}</span>
                        </div>
                        <div class="risk-recommendations">
                            ${this.aiPredictions.riskAnalysis.recommendations.map(rec => `
                                <div class="recommendation">• ${rec}</div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        predictionsContainer.innerHTML = html;
    }

    // Real-time Updates
    setupRealTimeUpdates() {
        setInterval(() => {
            this.simulateRealTimeUpdates();
        }, 3000);
    }

    simulateRealTimeUpdates() {
        // Simulate live user count
        this.liveUsers = Math.floor(Math.random() * 1000) + 500;
        
        // Simulate market data updates
        this.updateMarketData();
        
        // Simulate new notifications
        if (Math.random() > 0.8) {
            const notifications = [
                'New investment opportunity available!',
                'Your budget is 80% used this month',
                'Market alert: NIFTY 50 up 2% today',
                'Congratulations! You\'ve reached a savings milestone'
            ];
            
            const randomNotification = notifications[Math.floor(Math.random() * notifications.length)];
            this.sendPushNotification('WealthFlow Pro', randomNotification);
        }
        
        // Update UI
        this.updateRealTimeMetrics();
        this.updateConnectionStatus();
        this.updateSyncStatus();
    }

    updateRealTimeMetrics() {
        // Update live user count
        const liveUsersElement = document.getElementById('liveUsers');
        if (liveUsersElement) {
            liveUsersElement.textContent = `${this.liveUsers.toLocaleString()}`;
        }

        // Update last update time
        const lastUpdateElement = document.getElementById('lastUpdateTime');
        if (lastUpdateElement) {
            this.lastUpdateTime = new Date();
            lastUpdateElement.textContent = 'Just now';
        }

        // Update gamification level
        const gamificationLevelElement = document.getElementById('gamificationLevel');
        if (gamificationLevelElement) {
            gamificationLevelElement.textContent = `Level ${this.gamification.level}`;
        }

        const gamificationPointsElement = document.getElementById('gamificationPoints');
        if (gamificationPointsElement) {
            gamificationPointsElement.textContent = `${this.gamification.points} pts`;
        }
    }

    updateConnectionStatus() {
        const statusElement = document.getElementById('connectionStatus');
        if (!statusElement) return;
        
        const statusText = statusElement.querySelector('span');
        if (statusText) {
            statusText.textContent = this.connectionStatus.charAt(0).toUpperCase() + this.connectionStatus.slice(1);
        }
        
        statusElement.className = `connection-status ${this.connectionStatus}`;
    }

    updateSyncStatus() {
        const syncElement = document.getElementById('syncStatus');
        if (!syncElement) return;
        
        const syncText = syncElement.querySelector('span');
        if (syncText) {
            syncText.textContent = this.syncStatus === 'synced' ? 'Synced' : 'Syncing...';
        }
    }

    // Offline Capability
    setupOfflineCapability() {
        // Store data for offline use
        window.addEventListener('online', () => {
            this.syncOfflineData();
        });
        
        window.addEventListener('offline', () => {
            this.enableOfflineMode();
        });
    }

    syncOfflineData() {
        this.app.showNotification('Back online! Syncing data...', 'success');
        this.connectionStatus = 'connected';
        this.updateConnectionStatus();
    }

    enableOfflineMode() {
        this.connectionStatus = 'offline';
        this.updateConnectionStatus();
        this.app.showNotification('You are now in offline mode. Changes will be synced when you reconnect.', 'warning');
    }

    // Security Features
    setupSecurityFeatures() {
        // Session timeout
        let sessionTimeout;
        const resetSessionTimeout = () => {
            clearTimeout(sessionTimeout);
            sessionTimeout = setTimeout(() => {
                this.logout();
            }, 30 * 60 * 1000); // 30 minutes
        };
        
        // Reset timeout on user activity
        ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart'].forEach(event => {
            document.addEventListener(event, resetSessionTimeout);
        });
        
        resetSessionTimeout();
    }

    logout() {
        this.app.showNotification('Session expired. Please log in again.', 'warning');
    }

    // Handle real-time updates
    handleRealTimeUpdate(data) {
        // Process real-time updates from server
        console.log('Real-time update received:', data);
        
        // Update relevant parts of the app
        if (data.type === 'transaction') {
            this.app.transactions.push(data.transaction);
            this.app.renderTransactions();
            this.app.updateDashboard();
        } else if (data.type === 'market') {
            this.updateMarketData(data.marketData);
        }
    }

    handleCollaborationUpdate(data) {
        // Handle collaboration updates
        console.log('Collaboration update:', data);
        
        if (data.type === 'member_joined') {
            this.collaborators.push(data.member);
            this.renderCollaborationFeatures();
        } else if (data.type === 'activity') {
            // Add to activity feed
            this.addActivityToFeed(data.activity);
        }
    }

    handleSyncUpdate(data) {
        // Handle sync updates
        this.syncStatus = data.status;
        this.updateSyncStatus();
    }

    handleGamificationUpdate(data) {
        // Handle gamification updates
        if (data.type === 'achievement_unlocked') {
            this.gamification.achievements.push(data.achievement);
            this.renderGamification();
            this.sendPushNotification('Achievement Unlocked!', data.achievement.name);
        }
    }

    addActivityToFeed(activity) {
        // Add activity to the collaboration feed
        const activityFeed = document.querySelector('.activity-list');
        if (activityFeed) {
            const activityItem = document.createElement('div');
            activityItem.className = 'activity-item';
            activityItem.innerHTML = `
                <div class="activity-icon">
                    <i class="fas fa-${activity.icon}"></i>
                </div>
                <div class="activity-content">
                    <span class="activity-user">${activity.user}</span>
                    <span class="activity-action">${activity.action}</span>
                    <span class="activity-time">Just now</span>
                </div>
            `;
            activityFeed.insertBefore(activityItem, activityFeed.firstChild);
        }
    }

    updateInvestmentPortfolio() {
        // Update investment portfolio with real-time market data
        if (this.app.investments && this.app.investments.length > 0) {
            this.app.investments.forEach(investment => {
                // Simulate market price changes
                const marketChange = (Math.random() - 0.5) * 0.1; // ±5% change
                investment.currentValue = investment.initialValue * (1 + marketChange);
                investment.returns = ((investment.currentValue - investment.initialValue) / investment.initialValue) * 100;
            });
            
            // Update investment display
            this.app.updateInvestmentPortfolio();
        }
    }
}

// Export for use in main app
if (typeof module !== 'undefined' && module.exports) {
    module.exports = RealTimeFeatures;
} 