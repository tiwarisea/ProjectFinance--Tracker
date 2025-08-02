// WealthFlow Pro - AI-Powered Financial Intelligence Platform
// Advanced JavaScript with Premium Features, AI Insights, and Multiple Revenue Streams

class WealthFlowPro {
    constructor() {
        try {
            console.log('Creating WealthFlow Pro instance...');
            
            this.transactions = [];
            this.budgets = {};
            this.goals = [];
            this.subscription = {
                plan: 'free',
                features: ['basic_tracking', 'simple_charts', 'local_storage', 'basic_export'],
                billingCycle: 'monthly',
                nextBillingDate: null,
                paymentMethod: null,
                autoRenew: true
            };
            this.categories = {
                income: ['Salary', 'Freelance', 'Investment', 'Business', 'Rental Income', 'Dividends', 'Other Income'],
                expense: ['Food & Dining', 'Transportation', 'Shopping', 'Entertainment', 'Healthcare', 'Education', 'Housing', 'Utilities', 'Insurance', 'Taxes', 'Other'],
                investment: ['Stocks', 'Mutual Funds', 'Bonds', 'Real Estate', 'Cryptocurrency', 'Gold', 'Other Investments']
            };
            this.charts = {};
            this.analytics = {};
            this.aiInsights = [];
            this.investments = [];
            this.goals = [];
            this.challenges = [];
            this.financialScore = 750;
            this.portfolioValue = 0;
            this.totalReturns = 0;
            
            // Enhanced Real-time Features
            this.realTimeData = {
                lastUpdate: new Date(),
                updateInterval: 2000, // 2 seconds for real-time updates
                isLive: true,
                marketData: {},
                notifications: [],
                liveUsers: 0,
                serverStatus: 'connected',
                websocket: null,
                connectionStatus: 'disconnected',
                syncStatus: 'syncing',
                lastSyncTime: null,
                pendingChanges: [],
                collaborators: [],
                realTimeCollaboration: false
            };
            
            // Real-time Market Data
            this.marketData = {
                stocks: {},
                crypto: {},
                forex: {},
                commodities: {},
                lastUpdate: null,
                updateFrequency: 5000 // 5 seconds
            };
            
            // Push Notifications
            this.notifications = {
                enabled: false,
                permission: 'default',
                subscriptions: [],
                settings: {
                    spendingAlerts: true,
                    budgetWarnings: true,
                    investmentUpdates: true,
                    goalMilestones: true,
                    marketAlerts: true,
                    socialUpdates: true
                }
            };
            
            // AI & Predictive Features
            this.aiPredictions = {
                spendingForecast: {},
                budgetRecommendations: {},
                investmentSuggestions: {},
                riskAnalysis: {},
                nextBestAction: null,
                anomalyDetection: {},
                fraudDetection: {},
                personalizedInsights: {}
            };
            
            // Competitive Features
            this.gamification = {
                points: 0,
                level: 1,
                achievements: [],
                streaks: {
                    daily: 0,
                    weekly: 0,
                    monthly: 0
                },
                leaderboard: [],
                challenges: [],
                rewards: [],
                badges: [],
                experience: 0,
                nextLevelExp: 100,
                totalDaysTracked: 0,
                currentStreak: 0,
                longestStreak: 0,
                weeklyGoal: 0,
                monthlyGoal: 0
            };
            
            // Family Collaboration
            this.collaboration = {
                familyMembers: [],
                sharedAccounts: [],
                activityFeed: [],
                permissions: {},
                realTimeSync: false,
                lastActivity: null,
                notifications: []
            };
            
            // Revenue & Monetization
            this.revenue = {
                monthlyRevenue: 0,
                yearlyRevenue: 0,
                subscriptionRevenue: 0,
                affiliateRevenue: 0,
                contentRevenue: 0,
                marketplaceRevenue: 0,
                totalUsers: 0,
                premiumUsers: 0,
                conversionRate: 0,
                churnRate: 0,
                averageRevenuePerUser: 0,
                lifetimeValue: 0
            };
            
            // Performance & Analytics
            this.performance = {
                loadTime: 0,
                responseTime: 0,
                cacheHitRate: 0,
                errorRate: 0,
                uptime: 100,
                userSessions: 0,
                pageViews: 0,
                featureUsage: {},
                userEngagement: 0
            };
            
            // Security & Compliance
            this.security = {
                sessionTimeout: 30 * 60 * 1000, // 30 minutes
                lastActivity: new Date(),
                failedLoginAttempts: 0,
                accountLocked: false,
                twoFactorEnabled: false,
                dataEncryption: true,
                gdprCompliant: true,
                auditLog: []
            };
            
            console.log('WealthFlow Pro instance created successfully!');
        } catch (error) {
            console.error('Error creating WealthFlow Pro instance:', error);
            // Show user-friendly error message
            if (typeof this.showNotification === 'function') {
                this.showNotification('Failed to create app instance. Please refresh the page.', 'error');
            } else {
                alert('Failed to create app instance. Please refresh the page.');
            }
        }
    }

    init() {
        try {
            console.log('Initializing WealthFlow Pro...');
            
            this.loadData();
            this.setupEventListeners();
            this.populateCategories();
            this.updateDashboard();
            this.renderTransactions();
            this.updateCharts();
            this.generateAIInsights();
            this.setupNavigation();
            this.setupModals();
            this.updateSubscriptionStatus();
            this.updateInvestmentPortfolio();
            this.updateFinancialScore();
            this.initializeRevenueFeatures();
            this.trackUserEngagement();
            
            // Initialize Enhanced Real-time Features
            this.initializeRealTimeFeatures();
            this.startRealTimeUpdates();
            this.initializeAIPredictions();
            this.initializeGamification();
            this.initializeSocialFeatures();
            this.setupPerformanceOptimizations();
            this.initializePushNotifications();
            this.setupWebSocketConnection();
            this.initializeMarketData();
            this.setupOfflineCapability();
            this.initializeCollaboration();
            this.setupSecurityFeatures();
            
            // Ensure dashboard is active by default
            this.switchSection('dashboard');
            
            // Set default date to today
            const dateInput = document.getElementById('date');
            if (dateInput) {
                dateInput.value = new Date().toISOString().split('T')[0];
            }
            
            // Prevent frequent updates
            this.debounceUpdate = this.debounce(this.updateDashboard.bind(this), 300);
            
                    // Start real-time sync
        this.startRealTimeSync();
        
        console.log('WealthFlow Pro initialized successfully!');
        } catch (error) {
            console.error('Error initializing WealthFlow Pro:', error);
            // Show user-friendly error message
            this.showNotification('App initialization failed. Please refresh the page.', 'error');
        }
    }

    // Real-time WebSocket Connection
    setupWebSocketConnection() {
        try {
            // Simulate WebSocket connection for demo
            this.realTimeData.websocket = {
                send: (data) => {
                    console.log('WebSocket data sent:', data);
                    // Simulate server response
                    setTimeout(() => {
                        this.handleWebSocketMessage({
                            type: 'update',
                            data: data
                        });
                    }, 100);
                },
                close: () => {
                    this.realTimeData.connectionStatus = 'disconnected';
                    this.updateConnectionStatus();
                }
            };
            
            this.realTimeData.connectionStatus = 'connected';
            this.updateConnectionStatus();
            
            // Simulate real-time data updates
            setInterval(() => {
                this.simulateRealTimeUpdates();
            }, 3000);
            
        } catch (error) {
            console.error('WebSocket connection failed:', error);
            this.realTimeData.connectionStatus = 'failed';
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
        }
    }

    // Real-time Market Data Integration
    initializeMarketData() {
        this.updateMarketData();
        setInterval(() => {
            this.updateMarketData();
        }, this.marketData.updateFrequency);
    }

    updateMarketData() {
        // Simulate real-time market data
        const mockMarketData = {
            stocks: {
                'NIFTY50': { price: 19500 + Math.random() * 200, change: (Math.random() - 0.5) * 2 },
                'SENSEX': { price: 65000 + Math.random() * 500, change: (Math.random() - 0.5) * 1.5 },
                'HDFC': { price: 1600 + Math.random() * 50, change: (Math.random() - 0.5) * 3 },
                'TCS': { price: 3800 + Math.random() * 100, change: (Math.random() - 0.5) * 2.5 }
            },
            crypto: {
                'BTC': { price: 45000 + Math.random() * 2000, change: (Math.random() - 0.5) * 5 },
                'ETH': { price: 2800 + Math.random() * 200, change: (Math.random() - 0.5) * 4 },
                'BNB': { price: 320 + Math.random() * 20, change: (Math.random() - 0.5) * 6 }
            },
            forex: {
                'USD/INR': { rate: 83.5 + Math.random() * 0.5, change: (Math.random() - 0.5) * 0.1 },
                'EUR/INR': { rate: 91.2 + Math.random() * 0.8, change: (Math.random() - 0.5) * 0.15 }
            }
        };
        
        this.marketData = { ...this.marketData, ...mockMarketData, lastUpdate: new Date() };
        this.updateInvestmentPortfolio();
        this.updateMarketDataDisplay();
    }

    updateMarketDataDisplay() {
        const marketDataContainer = document.getElementById('marketData');
        if (!marketDataContainer) return;
        
        let html = '<div class="market-data-grid">';
        
        // Stocks
        html += '<div class="market-section"><h4>Stocks</h4>';
        Object.entries(this.marketData.stocks).forEach(([symbol, data]) => {
            const changeClass = data.change >= 0 ? 'positive' : 'negative';
            html += `
                <div class="market-item">
                    <span class="symbol">${symbol}</span>
                    <span class="price">₹${data.price.toFixed(2)}</span>
                    <span class="change ${changeClass}">${data.change >= 0 ? '+' : ''}${data.change.toFixed(2)}%</span>
                </div>
            `;
        });
        html += '</div>';
        
        // Crypto
        html += '<div class="market-section"><h4>Crypto</h4>';
        Object.entries(this.marketData.crypto).forEach(([symbol, data]) => {
            const changeClass = data.change >= 0 ? 'positive' : 'negative';
            html += `
                <div class="market-item">
                    <span class="symbol">${symbol}</span>
                    <span class="price">₹${data.price.toFixed(2)}</span>
                    <span class="change ${changeClass}">${data.change >= 0 ? '+' : ''}${data.change.toFixed(2)}%</span>
                </div>
            `;
        });
        html += '</div>';
        
        html += '</div>';
        marketDataContainer.innerHTML = html;
    }

    // Push Notifications
    initializePushNotifications() {
        if ('Notification' in window) {
            this.notifications.permission = Notification.permission;
            
            if (Notification.permission === 'default') {
                this.requestNotificationPermission();
            } else if (Notification.permission === 'granted') {
                this.notifications.enabled = true;
                this.setupNotificationListeners();
            }
        }
    }

    requestNotificationPermission() {
        Notification.requestPermission().then(permission => {
            this.notifications.permission = permission;
            if (permission === 'granted') {
                this.notifications.enabled = true;
                this.setupNotificationListeners();
                this.showNotification('Push notifications enabled!', 'success');
            }
        });
    }

    setupNotificationListeners() {
        // Listen for spending alerts
        this.transactions.forEach(transaction => {
            if (transaction.type === 'expense' && transaction.amount > 5000) {
                this.sendPushNotification('High Spending Alert', `You spent ₹${transaction.amount} on ${transaction.description}`);
            }
        });
        
        // Budget warnings
        const monthlyBudget = this.budgets.monthly || 0;
        const currentExpenses = this.calculateTotalExpenses();
        if (monthlyBudget > 0 && currentExpenses > monthlyBudget * 0.8) {
            this.sendPushNotification('Budget Warning', 'You\'re approaching your monthly budget limit!');
        }
    }

    sendPushNotification(title, message) {
        if (this.notifications.enabled && this.notifications.settings.spendingAlerts) {
            new Notification(title, {
                body: message,
                icon: '/favicon.ico',
                badge: '/favicon.ico',
                tag: 'wealthflow-notification'
            });
        }
    }

    // Real-time Collaboration
    initializeCollaboration() {
        this.collaboration.sharedAccounts = [
            {
                id: 1,
                name: 'Family Account',
                members: ['user1', 'user2', 'user3'],
                permissions: {
                    user1: 'admin',
                    user2: 'editor',
                    user3: 'viewer'
                }
            }
        ];
        
        this.collaboration.familyMembers = [
            { id: 'user1', name: 'You', role: 'admin' },
            { id: 'user2', name: 'Spouse', role: 'editor' },
            { id: 'user3', name: 'Child', role: 'viewer' }
        ];
        
        this.renderCollaborationFeatures();
    }

    renderCollaborationFeatures() {
        const collaborationContainer = document.getElementById('collaborationFeatures');
        if (!collaborationContainer) return;
        
        let html = `
            <div class="collaboration-overview">
                <h3>Family Collaboration</h3>
                <div class="family-members">
                    ${this.collaboration.familyMembers.map(member => `
                        <div class="family-member">
                            <div class="member-avatar">
                                <i class="fas fa-user"></i>
                            </div>
                            <div class="member-info">
                                <span class="member-name">${member.name}</span>
                                <span class="member-role">${member.role}</span>
                            </div>
                            <div class="member-status online">
                                <span class="status-dot"></span>
                                Online
                            </div>
                        </div>
                    `).join('')}
                </div>
                
                <div class="shared-accounts">
                    <h4>Shared Accounts</h4>
                    ${this.collaboration.sharedAccounts.map(account => `
                        <div class="shared-account">
                            <h5>${account.name}</h5>
                            <div class="account-members">
                                ${account.members.map(memberId => {
                                    const member = this.collaboration.familyMembers.find(m => m.id === memberId);
                                    return `<span class="member-tag">${member.name}</span>`;
                                }).join('')}
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
        
        collaborationContainer.innerHTML = html;
    }

    // Real-time Sync
    startRealTimeSync() {
        setInterval(() => {
            this.syncData();
        }, 5000); // Sync every 5 seconds
    }

    syncData() {
        this.realTimeData.lastSyncTime = new Date();
        this.realTimeData.syncStatus = 'syncing';
        
        // Simulate data sync
        setTimeout(() => {
            this.realTimeData.syncStatus = 'synced';
            this.updateSyncStatus();
            
            // Process pending changes
            if (this.realTimeData.pendingChanges.length > 0) {
                this.processPendingChanges();
            }
        }, 1000);
    }

    processPendingChanges() {
        this.realTimeData.pendingChanges.forEach(change => {
            switch (change.type) {
                case 'transaction_added':
                    this.addTransactionFromSync(change.data);
                    break;
                case 'transaction_updated':
                    this.updateTransactionFromSync(change.data);
                    break;
                case 'budget_updated':
                    this.updateBudgetFromSync(change.data);
                    break;
            }
        });
        
        this.realTimeData.pendingChanges = [];
    }

    // Enhanced AI Predictions
    initializeAIPredictions() {
        this.aiPredictions.spendingForecast = this.generateSpendingForecast();
        this.aiPredictions.budgetRecommendations = this.generateBudgetRecommendations();
        this.aiPredictions.investmentSuggestions = this.generateInvestmentSuggestions();
        this.aiPredictions.riskAnalysis = this.analyzeRiskProfile();
        this.aiPredictions.anomalyDetection = this.detectAnomalies();
        this.aiPredictions.fraudDetection = this.detectFraud();
        this.aiPredictions.personalizedInsights = this.generatePersonalizedInsights();
        
        this.renderAIPredictions();
    }

    generateSpendingForecast() {
        const historicalData = this.transactions
            .filter(t => t.type === 'expense')
            .slice(-30); // Last 30 days
        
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

    generateInvestmentSuggestions() {
        const riskProfile = this.analyzeRiskProfile();
        const currentInvestments = this.investments;
        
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
            ],
            rebalancingNeeded: this.checkRebalancingNeeded()
        };
    }

    analyzeRiskProfile() {
        const age = 30; // Simulated age
        const income = this.calculateTotalIncome();
        const expenses = this.calculateTotalExpenses();
        const savings = income - expenses;
        const investmentRatio = this.calculateInvestmentRatio();
        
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

    detectAnomalies() {
        const anomalies = [];
        
        // Spending anomalies
        const recentTransactions = this.transactions
            .filter(t => t.type === 'expense')
            .slice(-10);
        
        const avgAmount = recentTransactions.reduce((sum, t) => sum + t.amount, 0) / recentTransactions.length;
        
        recentTransactions.forEach(transaction => {
            if (transaction.amount > avgAmount * 3) {
                anomalies.push({
                    type: 'high_spending',
                    transaction: transaction,
                    severity: 'high',
                    description: `Unusually high spending of ₹${transaction.amount}`
                });
            }
        });
        
        // Time-based anomalies
        const weekendSpending = this.transactions
            .filter(t => t.type === 'expense' && new Date(t.date).getDay() === 0)
            .reduce((sum, t) => sum + t.amount, 0);
        
        if (weekendSpending > this.calculateTotalExpenses() * 0.4) {
            anomalies.push({
                type: 'weekend_spending',
                severity: 'medium',
                description: 'High weekend spending detected'
            });
        }
        
        return anomalies;
    }

    detectFraud() {
        const fraudIndicators = [];
        
        // Duplicate transactions
        const descriptions = this.transactions.map(t => t.description.toLowerCase());
        const duplicates = descriptions.filter((item, index) => descriptions.indexOf(item) !== index);
        
        if (duplicates.length > 0) {
            fraudIndicators.push({
                type: 'duplicate_transactions',
                severity: 'medium',
                description: 'Potential duplicate transactions detected'
            });
        }
        
        // Unusual locations
        const locationKeywords = ['international', 'foreign', 'overseas'];
        const suspiciousTransactions = this.transactions.filter(t => 
            locationKeywords.some(keyword => t.description.toLowerCase().includes(keyword))
        );
        
        if (suspiciousTransactions.length > 0) {
            fraudIndicators.push({
                type: 'unusual_locations',
                severity: 'high',
                description: 'Transactions from unusual locations detected'
            });
        }
        
        return fraudIndicators;
    }

    generatePersonalizedInsights() {
        const insights = [];
        
        // Spending pattern insights
        const topCategory = this.getTopSpendingCategory();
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
        const savingsRate = this.calculateSavingsRate();
        if (savingsRate < 20) {
            insights.push({
                type: 'savings_goal',
                title: 'Boost Your Savings',
                message: `Your savings rate is ${savingsRate.toFixed(1)}%. Aim for 20% or higher.`,
                action: 'Review your expenses and identify areas to cut back',
                priority: 'high'
            });
        }
        
        // Investment insights
        const investmentValue = this.calculateInvestmentValue();
        if (investmentValue < this.calculateTotalIncome() * 0.1) {
            insights.push({
                type: 'investment_opportunity',
                title: 'Investment Opportunity',
                message: 'Consider increasing your investment allocation',
                action: 'Start with 10% of your income in diversified investments',
                priority: 'medium'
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

    // Enhanced Gamification
    initializeGamification() {
        this.gamification.points = this.calculateGamificationPoints();
        this.gamification.level = this.calculateLevel();
        this.gamification.achievements = this.checkAchievements();
        this.gamification.streaks = this.calculateStreaks();
        
        this.renderGamification();
    }

    calculateGamificationPoints() {
        let points = 0;
        
        // Points for transactions
        points += this.transactions.length * 10;
        
        // Points for savings
        const savingsRate = this.calculateSavingsRate();
        points += savingsRate * 50;
        
        // Points for goals achieved
        points += this.goals.filter(g => g.currentAmount >= g.targetAmount).length * 200;
        
        // Points for consistent tracking
        const daysTracked = this.calculateDaysTracked();
        points += daysTracked * 5;
        
        return points;
    }

    calculateLevel() {
        return Math.floor(this.gamification.points / 1000) + 1;
    }

    checkAchievements() {
        const achievements = [];
        
        // First transaction
        if (this.transactions.length >= 1) {
            achievements.push({
                id: 'first_transaction',
                name: 'First Step',
                description: 'Added your first transaction',
                icon: 'fa-star',
                unlocked: true
            });
        }
        
        // 10 transactions
        if (this.transactions.length >= 10) {
            achievements.push({
                id: 'ten_transactions',
                name: 'Getting Started',
                description: 'Added 10 transactions',
                icon: 'fa-list',
                unlocked: true
            });
        }
        
        // 20% savings rate
        if (this.calculateSavingsRate() >= 20) {
            achievements.push({
                id: 'savings_master',
                name: 'Savings Master',
                description: 'Achieved 20% savings rate',
                icon: 'fa-piggy-bank',
                unlocked: true
            });
        }
        
        // Budget set
        if (this.budgets.monthly > 0) {
            achievements.push({
                id: 'budget_setter',
                name: 'Budget Setter',
                description: 'Set your first monthly budget',
                icon: 'fa-bullseye',
                unlocked: true
            });
        }
        
        return achievements;
    }

    calculateStreaks() {
        const today = new Date();
        const transactions = this.transactions.sort((a, b) => new Date(b.date) - new Date(a.date));
        
        let dailyStreak = 0;
        let weeklyStreak = 0;
        let monthlyStreak = 0;
        
        // Calculate daily streak
        for (let i = 0; i < 30; i++) {
            const checkDate = new Date(today);
            checkDate.setDate(checkDate.getDate() - i);
            const dateStr = checkDate.toISOString().split('T')[0];
            
            if (transactions.some(t => t.date === dateStr)) {
                dailyStreak++;
            } else {
                break;
            }
        }
        
        return { daily: dailyStreak, weekly: weeklyStreak, monthly: monthlyStreak };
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

    // Performance Optimizations
    setupPerformanceOptimizations() {
        // Implement virtual scrolling for large transaction lists
        this.setupVirtualScrolling();
        
        // Implement lazy loading for charts
        this.setupLazyLoading();
        
        // Implement service worker for offline functionality
        this.setupServiceWorker();
        
        // Implement caching strategies
        this.setupCaching();
    }

    setupVirtualScrolling() {
        const transactionsList = document.getElementById('transactionsList');
        if (!transactionsList) return;
        
        // Only render visible transactions
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                }
            });
        });
        
        // Observe transaction items
        transactionsList.querySelectorAll('.transaction-item').forEach(item => {
            observer.observe(item);
        });
    }

    setupLazyLoading() {
        // Lazy load charts when they become visible
        const chartContainers = document.querySelectorAll('.chart-container');
        const chartObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const chartId = entry.target.querySelector('canvas').id;
                    this.loadChart(chartId);
                    chartObserver.unobserve(entry.target);
                }
            });
        });
        
        chartContainers.forEach(container => {
            chartObserver.observe(container);
        });
    }

    setupServiceWorker() {
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.register('/sw.js')
                .then(registration => {
                    console.log('Service Worker registered');
                })
                .catch(error => {
                    console.log('Service Worker registration failed');
                });
        }
    }

    setupCaching() {
        // Cache frequently accessed data
        this.cache.userPreferences = {
            theme: localStorage.getItem('theme') || 'light',
            currency: localStorage.getItem('currency') || 'INR',
            language: localStorage.getItem('language') || 'en'
        };
    }

    // Offline Capability
    setupOfflineCapability() {
        this.cache.offlineData = [];
        
        // Store data for offline use
        window.addEventListener('online', () => {
            this.syncOfflineData();
        });
        
        window.addEventListener('offline', () => {
            this.enableOfflineMode();
        });
    }

    syncOfflineData() {
        if (this.cache.offlineData.length > 0) {
            this.cache.offlineData.forEach(data => {
                this.realTimeData.pendingChanges.push(data);
            });
            this.cache.offlineData = [];
            this.showNotification('Offline data synced successfully!', 'success');
        }
    }

    enableOfflineMode() {
        this.realTimeData.connectionStatus = 'offline';
        this.updateConnectionStatus();
        this.showNotification('You are now in offline mode. Changes will be synced when you reconnect.', 'warning');
    }

    // Security Features
    setupSecurityFeatures() {
        // Session timeout
        let sessionTimeout;
        const resetSessionTimeout = () => {
            clearTimeout(sessionTimeout);
            sessionTimeout = setTimeout(() => {
                this.logout();
            }, this.security.sessionTimeout * 60 * 1000);
        };
        
        // Reset timeout on user activity
        ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart'].forEach(event => {
            document.addEventListener(event, resetSessionTimeout);
        });
        
        resetSessionTimeout();
    }

    logout() {
        // Clear sensitive data
        this.security.loginHistory.push({
            logoutTime: new Date().toISOString(),
            reason: 'session_timeout'
        });
        
        // Redirect to login or show login modal
        this.showNotification('Session expired. Please log in again.', 'warning');
    }

    // Update UI elements for real-time features
    updateConnectionStatus() {
        const statusElement = document.getElementById('connectionStatus');
        if (!statusElement) return;
        
        const status = this.realTimeData.connectionStatus;
        const statusText = status.charAt(0).toUpperCase() + status.slice(1);
        
        statusElement.textContent = statusText;
        statusElement.className = `connection-status ${status}`;
    }

    updateSyncStatus() {
        const syncElement = document.getElementById('syncStatus');
        if (!syncElement) return;
        
        const status = this.realTimeData.syncStatus;
        const lastSync = this.realTimeData.lastSyncTime;
        
        syncElement.textContent = status === 'synced' ? 
            `Last synced: ${lastSync.toLocaleTimeString()}` : 
            'Syncing...';
    }

    // Simulate real-time updates
    simulateRealTimeUpdates() {
        // Simulate live user count
        this.realTimeData.liveUsers = Math.floor(Math.random() * 1000) + 500;
        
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
            this.showPushNotification('WealthFlow Pro', randomNotification);
        }
        
        // Update UI
        this.updateRealTimeMetrics();
        this.updateConnectionStatus();
        this.updateSyncStatus();
    }

    // Enhanced real-time metrics
    updateRealTimeMetrics() {
        const today = new Date().toISOString().split('T')[0];
        const todaySpending = this.transactions
            .filter(t => t.type === 'expense' && t.date === today)
            .reduce((total, t) => total + t.amount, 0);
        
        const weekStart = new Date();
        weekStart.setDate(weekStart.getDate() - weekStart.getDay());
        const weekSpending = this.transactions
            .filter(t => t.type === 'expense' && new Date(t.date) >= weekStart)
            .reduce((total, t) => total + t.amount, 0);
        
        const monthStart = new Date();
        monthStart.setDate(1);
        const monthSpending = this.transactions
            .filter(t => t.type === 'expense' && new Date(t.date) >= monthStart)
            .reduce((total, t) => total + t.amount, 0);
        
        // Update basic metrics
        const todayElement = document.getElementById('todaySpending');
        const weekElement = document.getElementById('weekSpending');
        const monthElement = document.getElementById('monthSpending');
        
        if (todayElement) todayElement.textContent = `₹${todaySpending.toFixed(2)}`;
        if (weekElement) weekElement.textContent = `₹${weekSpending.toFixed(2)}`;
        if (monthElement) monthElement.textContent = `₹${monthSpending.toFixed(2)}`;

        // Update budget status
        const budgetStatusElement = document.getElementById('budgetStatusLive');
        const budgetProgressElement = document.getElementById('budgetProgressLive');
        if (budgetStatusElement && budgetProgressElement) {
            const monthlyBudget = this.budgets.monthly || 0;
            if (monthlyBudget > 0) {
                const budgetUsage = (monthSpending / monthlyBudget) * 100;
                budgetStatusElement.textContent = budgetUsage > 100 ? 'Over Budget' : 'On Track';
                budgetProgressElement.textContent = `${budgetUsage.toFixed(1)}%`;
                budgetProgressElement.className = budgetUsage > 90 ? 'metric-change negative' : 'metric-change positive';
            } else {
                budgetStatusElement.textContent = 'No Budget Set';
                budgetProgressElement.textContent = '0%';
            }
        }

        // Update investment returns
        const investmentReturnsElement = document.getElementById('investmentReturns');
        const investmentReturnsChangeElement = document.getElementById('investmentReturnsChange');
        if (investmentReturnsElement && investmentReturnsChangeElement) {
            const totalReturns = this.calculateTotalReturns();
            investmentReturnsElement.textContent = `₹${totalReturns.toFixed(2)}`;
            
            const investmentValue = this.calculateInvestmentValue();
            if (investmentValue > 0) {
                const returnRate = (totalReturns / (investmentValue - totalReturns)) * 100;
                investmentReturnsChangeElement.textContent = `${returnRate >= 0 ? '+' : ''}${returnRate.toFixed(1)}%`;
                investmentReturnsChangeElement.className = returnRate >= 0 ? 'metric-change positive' : 'metric-change negative';
            } else {
                investmentReturnsChangeElement.textContent = '+0%';
            }
        }

        // Update spending velocity
        const spendingVelocity = this.calculateSpendingVelocity();
        const velocityElement = document.getElementById('spendingVelocity');
        if (velocityElement) {
            velocityElement.textContent = `₹${spendingVelocity.toFixed(2)}/day`;
        }

        // Update live user count
        const liveUsersElement = document.getElementById('liveUsers');
        if (liveUsersElement) {
            liveUsersElement.textContent = `${this.realTimeData.liveUsers.toLocaleString()} users online`;
        }
    }

    setupEventListeners() {
        try {
            // Form submissions
            const transactionForm = document.getElementById('transactionForm');
            if (transactionForm) {
                transactionForm.addEventListener('submit', (e) => {
                    e.preventDefault();
                    this.addTransaction();
                });
            }

        const quickAddForm = document.getElementById('quickAddForm');
        if (quickAddForm) {
            quickAddForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.addQuickTransaction();
            });
        }

        // Budget management
        const setBudgetBtn = document.getElementById('setBudget');
        if (setBudgetBtn) {
            setBudgetBtn.addEventListener('click', () => {
                this.setMonthlyBudget();
            });
        }

        // Goals management
        const addGoalBtnMain = document.getElementById('addGoal');
        if (addGoalBtnMain) {
            addGoalBtnMain.addEventListener('click', () => {
                this.addGoal();
            });
        }

        // Advanced Features Event Listeners
        const bankSyncBtn = document.getElementById('bankSyncBtn');
        if (bankSyncBtn) {
            bankSyncBtn.addEventListener('click', () => {
                this.simulateBankSync();
            });
        }

        const aiInsightBtn = document.getElementById('aiInsightBtn');
        if (aiInsightBtn) {
            aiInsightBtn.addEventListener('click', () => {
                this.generateAIInsights();
            });
        }

        const refreshDashboard = document.getElementById('refreshDashboard');
        if (refreshDashboard) {
            refreshDashboard.addEventListener('click', () => {
                this.updateDashboard();
                this.updateRealTimeMetrics();
                this.showNotification('Dashboard refreshed with latest data!', 'success');
            });
        }

        // Filters
        const filterType = document.getElementById('filterType');
        if (filterType) {
            filterType.addEventListener('change', () => {
                this.filterTransactions();
            });
        }

        const filterCategory = document.getElementById('filterCategory');
        if (filterCategory) {
            filterCategory.addEventListener('change', () => {
                this.filterTransactions();
            });
        }

        const searchTransactions = document.getElementById('searchTransactions');
        if (searchTransactions) {
            searchTransactions.addEventListener('input', () => {
                this.filterTransactions();
            });
        }

        // Quick actions
        const quickAddBtn = document.getElementById('quickAddBtn');
        if (quickAddBtn) {
            quickAddBtn.addEventListener('click', () => {
                this.showQuickAddModal();
            });
        }

        const exportDataBtn = document.getElementById('exportDataBtn');
        if (exportDataBtn) {
            exportDataBtn.addEventListener('click', () => {
                this.exportData();
            });
        }

        // Premium features
        const upgradeBtn = document.getElementById('upgradeBtn');
        if (upgradeBtn) {
            upgradeBtn.addEventListener('click', () => {
                this.showSubscriptionModal();
            });
        }

        const upgradeToProBtn = document.getElementById('upgradeToPro');
        if (upgradeToProBtn) {
            upgradeToProBtn.addEventListener('click', () => {
                this.upgradeToPro();
            });
        }

        // Navigation
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const sectionId = e.currentTarget.dataset.section;
                if (sectionId) {
                    this.switchSection(sectionId);
                }
            });
        });

        // Section-specific buttons
        const addTransactionBtn = document.getElementById('addTransactionBtn');
        if (addTransactionBtn) {
            addTransactionBtn.addEventListener('click', () => {
                this.toggleTransactionForm();
            });
        }

        const createBudgetBtn = document.getElementById('createBudgetBtn');
        if (createBudgetBtn) {
            createBudgetBtn.addEventListener('click', () => {
                this.createCategoryBudget();
            });
        }

        const addGoalBtn = document.getElementById('addGoalBtn');
        if (addGoalBtn) {
            addGoalBtn.addEventListener('click', () => {
                this.toggleGoalForm();
            });
        }

        // Revenue feature buttons
        const refreshInsights = document.getElementById('refreshInsights');
        if (refreshInsights) {
            refreshInsights.addEventListener('click', () => {
                this.generateAIInsights();
            });
        }

        const createChallengeBtn = document.getElementById('createChallengeBtn');
        if (createChallengeBtn) {
            createChallengeBtn.addEventListener('click', () => {
                this.createFinancialChallenge();
            });
        }

        // Real-time feature event listeners
        const refreshMarketData = document.getElementById('refreshMarketData');
        if (refreshMarketData) {
            refreshMarketData.addEventListener('click', () => {
                this.updateMarketData();
                this.updateMarketDataDisplay();
                this.showNotification('Market data updated!', 'success');
            });
        }

        // Type change handler
        const typeSelect = document.getElementById('type');
        if (typeSelect) {
            typeSelect.addEventListener('change', () => {
                this.updateCategoryOptions();
            });
        }
        } catch (error) {
            console.error('Error setting up event listeners:', error);
        }
    }

    setupNavigation() {
        const navButtons = document.querySelectorAll('.nav-btn');
        navButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active class from all buttons
                navButtons.forEach(b => b.classList.remove('active'));
                // Add active class to clicked button
                btn.classList.add('active');
                
                // Show corresponding section
                const sectionId = btn.dataset.section;
                this.switchSection(sectionId);
            });
        });
    }

    switchSection(sectionId) {
        // Hide all sections
        document.querySelectorAll('.content-section').forEach(section => {
            section.classList.remove('active');
        });
        
        // Show selected section
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.classList.add('active');
            
                    // Initialize section-specific features
        if (sectionId === 'analytics' && this.subscription.plan === 'pro') {
            this.initAdvancedAnalytics();
        } else if (sectionId === 'insights' && this.subscription.plan === 'pro') {
            this.generateDetailedInsights();
        } else if (sectionId === 'revenue-dashboard' && this.subscription.plan === 'pro') {
            this.showRevenueDashboard();
        } else if (sectionId === 'affiliate-dashboard' && this.subscription.plan === 'pro') {
            this.showAffiliateDashboard();
        } else if (sectionId === 'premium-content' && this.subscription.plan === 'pro') {
            this.showPremiumContent();
        } else if (sectionId === 'marketplace' && this.subscription.plan === 'pro') {
            this.showMarketplace();
        } else if (sectionId === 'social' && this.subscription.plan === 'pro') {
            this.renderChallenges();
        }
        
        // Track user engagement for revenue analytics
        if (this.subscription.plan === 'pro') {
            this.trackFeatureUsage(sectionId);
        }
        }
    }

    setupModals() {
        // Subscription modal
        const subscriptionModal = document.getElementById('subscriptionModal');
        const upgradeBtn = document.getElementById('upgradeBtn');
        
        if (subscriptionModal && upgradeBtn) {
            const closeBtn = subscriptionModal.querySelector('.close');
            
            if (closeBtn) {
                upgradeBtn.addEventListener('click', () => {
                    subscriptionModal.style.display = 'block';
                });

                closeBtn.addEventListener('click', () => {
                    subscriptionModal.style.display = 'none';
                });

                window.addEventListener('click', (e) => {
                    if (e.target === subscriptionModal) {
                        subscriptionModal.style.display = 'none';
                    }
                });
            }
        }

        // Quick add modal
        const quickAddModal = document.getElementById('quickAddModal');
        const quickAddBtn = document.getElementById('quickAddBtn');
        
        if (quickAddModal && quickAddBtn) {
            const quickCloseBtn = quickAddModal.querySelector('.close');
            
            if (quickCloseBtn) {
                quickAddBtn.addEventListener('click', () => {
                    quickAddModal.style.display = 'block';
                });

                quickCloseBtn.addEventListener('click', () => {
                    quickAddModal.style.display = 'none';
                });

                document.querySelectorAll('.close-modal').forEach(btn => {
                    btn.addEventListener('click', () => {
                        quickAddModal.style.display = 'none';
                    });
                });

                window.addEventListener('click', (e) => {
                    if (e.target === quickAddModal) {
                        quickAddModal.style.display = 'none';
                    }
                });
            }
        }
    }

    addTransaction() {
        const form = document.getElementById('transactionForm');
        const formData = new FormData(form);
        
        const transaction = {
            id: Date.now(),
            description: formData.get('description'),
            amount: parseFloat(formData.get('amount')),
            type: formData.get('type'),
            category: formData.get('category'),
            date: formData.get('date'),
            tags: formData.get('tags') ? formData.get('tags').split(',').map(tag => tag.trim()) : [],
            timestamp: new Date().toISOString()
        };

        this.transactions.push(transaction);
        this.saveData();
        this.debounceUpdate();
        this.renderTransactions();
        this.updateCharts();
        this.generateAIInsights();
        
        form.reset();
        const dateInput = document.getElementById('date');
        if (dateInput) {
            dateInput.value = new Date().toISOString().split('T')[0];
        }
        
        this.showNotification('Transaction added successfully!', 'success');
    }

    addQuickTransaction() {
        const form = document.getElementById('quickAddForm');
        const formData = new FormData(form);
        
        const transaction = {
            id: Date.now(),
            description: formData.get('quickDescription'),
            amount: parseFloat(formData.get('quickAmount')),
            type: formData.get('quickType'),
            category: this.getDefaultCategory(formData.get('quickType')),
            date: new Date().toISOString().split('T')[0],
            tags: [],
            timestamp: new Date().toISOString()
        };

        this.transactions.push(transaction);
        this.saveData();
        this.debounceUpdate();
        this.renderTransactions();
        this.updateCharts();
        
        form.reset();
        const modal = document.getElementById('quickAddModal');
        if (modal) {
            modal.style.display = 'none';
        }
        
        this.showNotification('Quick transaction added!', 'success');
    }

    getDefaultCategory(type) {
        return type === 'income' ? 'Salary' : 'Other';
    }

    updateCategoryOptions() {
        const typeSelect = document.getElementById('type');
        const categorySelect = document.getElementById('category');
        const selectedType = typeSelect.value;
        
        categorySelect.innerHTML = '<option value="">Select Category</option>';
        
        if (selectedType && this.categories[selectedType]) {
            this.categories[selectedType].forEach(category => {
                const option = document.createElement('option');
                option.value = category;
                option.textContent = category;
                categorySelect.appendChild(option);
            });
        }
    }

    populateCategories() {
        this.updateCategoryOptions();
        
        // Populate filter categories
        const filterCategory = document.getElementById('filterCategory');
        filterCategory.innerHTML = '<option value="all">All Categories</option>';
        
        Object.values(this.categories).flat().forEach(category => {
            const option = document.createElement('option');
            option.value = category;
            option.textContent = category;
            filterCategory.appendChild(option);
        });
    }

    updateDashboard() {
        const totalBalance = this.calculateTotalBalance();
        const totalIncome = this.calculateTotalIncome();
        const totalExpenses = this.calculateTotalExpenses();
        const savingsRate = this.calculateSavingsRate();
        const investmentValue = this.calculateInvestmentValue();
        const totalReturns = this.calculateTotalReturns();
        
        // Update balance cards with smooth transitions
        const balanceElement = document.getElementById('totalBalance');
        const incomeElement = document.getElementById('totalIncome');
        const expenseElement = document.getElementById('totalExpenses');
        const savingsElement = document.getElementById('savingsRate');
        
        if (balanceElement) balanceElement.textContent = `₹${totalBalance.toFixed(2)}`;
        if (incomeElement) incomeElement.textContent = `₹${totalIncome.toFixed(2)}`;
        if (expenseElement) expenseElement.textContent = `₹${totalExpenses.toFixed(2)}`;
        if (savingsElement) savingsElement.textContent = `${savingsRate.toFixed(1)}%`;
        
        // Update investment values
        const investmentElement = document.getElementById('investmentValue');
        const investmentReturnsElement = document.getElementById('investmentReturns');
        if (investmentElement) investmentElement.textContent = `₹${investmentValue.toFixed(2)}`;
        if (investmentReturnsElement) investmentReturnsElement.textContent = `₹${totalReturns.toFixed(2)}`;
        
        // Update change indicators
        this.updateChangeIndicators();
        
        // Update real-time metrics
        this.updateRealTimeMetrics();
        
        // Update budget status
        this.updateBudgetStatus();
    }

    calculateTotalBalance() {
        return this.transactions.reduce((total, transaction) => {
            return total + (transaction.type === 'income' ? transaction.amount : -transaction.amount);
        }, 0);
    }

    calculateTotalIncome() {
        const currentMonth = new Date().getMonth();
        const currentYear = new Date().getFullYear();
        
        return this.transactions
            .filter(t => t.type === 'income' && new Date(t.date).getMonth() === currentMonth && new Date(t.date).getFullYear() === currentYear)
            .reduce((total, t) => total + t.amount, 0);
    }

    calculateTotalExpenses() {
        const currentMonth = new Date().getMonth();
        const currentYear = new Date().getFullYear();
        
        return this.transactions
            .filter(t => t.type === 'expense' && new Date(t.date).getMonth() === currentMonth && new Date(t.date).getFullYear() === currentYear)
            .reduce((total, t) => total + t.amount, 0);
    }

    calculateSavingsRate() {
        const income = this.calculateTotalIncome();
        const expenses = this.calculateTotalExpenses();
        
        if (income === 0) return 0;
        return ((income - expenses) / income) * 100;
    }

    calculateInvestmentValue() {
        return this.investments.reduce((total, investment) => {
            return total + investment.currentValue;
        }, 0);
    }

    calculateTotalReturns() {
        return this.investments.reduce((total, investment) => {
            return total + (investment.currentValue - investment.initialValue);
        }, 0);
    }

    updateInvestmentPortfolio() {
        // Simulate investment data
        if (this.investments.length === 0) {
            this.investments = [
                {
                    id: 1,
                    name: 'Nifty 50 ETF',
                    type: 'Stocks',
                    initialValue: 50000,
                    currentValue: 55000,
                    returns: 10
                },
                {
                    id: 2,
                    name: 'HDFC Bank',
                    type: 'Stocks',
                    initialValue: 30000,
                    currentValue: 33000,
                    returns: 10
                },
                {
                    id: 3,
                    name: 'Gold ETF',
                    type: 'Gold',
                    initialValue: 20000,
                    currentValue: 22000,
                    returns: 10
                }
            ];
        }
    }

    updateFinancialScore() {
        const savingsRate = this.calculateSavingsRate();
        const debtRatio = this.calculateDebtRatio();
        const investmentRatio = this.calculateInvestmentRatio();
        
        let score = 750; // Base score
        
        // Adjust based on savings rate
        if (savingsRate >= 20) score += 50;
        else if (savingsRate >= 10) score += 25;
        else if (savingsRate < 5) score -= 25;
        
        // Adjust based on investment ratio
        if (investmentRatio >= 0.3) score += 50;
        else if (investmentRatio >= 0.1) score += 25;
        
        // Adjust based on debt ratio
        if (debtRatio <= 0.3) score += 25;
        else if (debtRatio > 0.7) score -= 25;
        
        this.financialScore = Math.max(300, Math.min(850, score));
        
        const scoreElement = document.getElementById('financialScore');
        if (scoreElement) scoreElement.textContent = this.financialScore;
    }

    calculateDebtRatio() {
        const totalDebt = this.transactions
            .filter(t => t.type === 'expense' && t.category === 'Debt')
            .reduce((total, t) => total + t.amount, 0);
        const totalIncome = this.calculateTotalIncome();
        
        return totalIncome > 0 ? totalDebt / totalIncome : 0;
    }

    calculateInvestmentRatio() {
        const investmentValue = this.calculateInvestmentValue();
        const totalAssets = this.calculateTotalBalance() + investmentValue;
        
        return totalAssets > 0 ? investmentValue / totalAssets : 0;
    }

    updateChangeIndicators() {
        const currentMonth = new Date().getMonth();
        const lastMonth = currentMonth === 0 ? 11 : currentMonth - 1;
        const currentYear = new Date().getFullYear();
        const lastYear = currentMonth === 0 ? currentYear - 1 : currentYear;
        
        // Calculate current month totals
        const currentIncome = this.calculateTotalIncome();
        const currentExpenses = this.calculateTotalExpenses();
        
        // Calculate last month totals
        const lastMonthIncome = this.transactions
            .filter(t => t.type === 'income' && new Date(t.date).getMonth() === lastMonth && new Date(t.date).getFullYear() === lastYear)
            .reduce((total, t) => total + t.amount, 0);
            
        const lastMonthExpenses = this.transactions
            .filter(t => t.type === 'expense' && new Date(t.date).getMonth() === lastMonth && new Date(t.date).getFullYear() === lastYear)
            .reduce((total, t) => total + t.amount, 0);
        
        // Calculate changes
        const incomeChange = lastMonthIncome > 0 ? ((currentIncome - lastMonthIncome) / lastMonthIncome) * 100 : 0;
        const expenseChange = lastMonthExpenses > 0 ? ((currentExpenses - lastMonthExpenses) / lastMonthExpenses) * 100 : 0;
        const balanceChange = ((currentIncome - currentExpenses) - (lastMonthIncome - lastMonthExpenses)) / Math.max(1, lastMonthIncome - lastMonthExpenses) * 100;
        
        // Update indicators
        document.getElementById('incomeChange').textContent = `${incomeChange >= 0 ? '+' : ''}${incomeChange.toFixed(1)}% vs last month`;
        document.getElementById('expenseChange').textContent = `${expenseChange >= 0 ? '+' : ''}${expenseChange.toFixed(1)}% vs last month`;
        document.getElementById('balanceChange').textContent = `${balanceChange >= 0 ? '+' : ''}${balanceChange.toFixed(1)}% this month`;
        document.getElementById('savingsChange').textContent = `Target: 20%`;
    }

    updateRealTimeMetrics() {
        const today = new Date().toISOString().split('T')[0];
        const todaySpending = this.transactions
            .filter(t => t.type === 'expense' && t.date === today)
            .reduce((total, t) => total + t.amount, 0);
        
        const weekStart = new Date();
        weekStart.setDate(weekStart.getDate() - weekStart.getDay());
        const weekSpending = this.transactions
            .filter(t => t.type === 'expense' && new Date(t.date) >= weekStart)
            .reduce((total, t) => total + t.amount, 0);
        
        const monthStart = new Date();
        monthStart.setDate(1);
        const monthSpending = this.transactions
            .filter(t => t.type === 'expense' && new Date(t.date) >= monthStart)
            .reduce((total, t) => total + t.amount, 0);
        
        // Update basic metrics
        const todayElement = document.getElementById('todaySpending');
        const weekElement = document.getElementById('weekSpending');
        const monthElement = document.getElementById('monthSpending');
        
        if (todayElement) todayElement.textContent = `₹${todaySpending.toFixed(2)}`;
        if (weekElement) weekElement.textContent = `₹${weekSpending.toFixed(2)}`;
        if (monthElement) monthElement.textContent = `₹${monthSpending.toFixed(2)}`;

        // Update budget status
        const budgetStatusElement = document.getElementById('budgetStatusLive');
        const budgetProgressElement = document.getElementById('budgetProgressLive');
        if (budgetStatusElement && budgetProgressElement) {
            const monthlyBudget = this.budgets.monthly || 0;
            if (monthlyBudget > 0) {
                const budgetUsage = (monthSpending / monthlyBudget) * 100;
                budgetStatusElement.textContent = budgetUsage > 100 ? 'Over Budget' : 'On Track';
                budgetProgressElement.textContent = `${budgetUsage.toFixed(1)}%`;
                budgetProgressElement.className = budgetUsage > 90 ? 'metric-change negative' : 'metric-change positive';
            } else {
                budgetStatusElement.textContent = 'No Budget Set';
                budgetProgressElement.textContent = '0%';
            }
        }

        // Update investment returns
        const investmentReturnsElement = document.getElementById('investmentReturns');
        const investmentReturnsChangeElement = document.getElementById('investmentReturnsChange');
        if (investmentReturnsElement && investmentReturnsChangeElement) {
            const totalReturns = this.calculateTotalReturns();
            investmentReturnsElement.textContent = `₹${totalReturns.toFixed(2)}`;
            
            const investmentValue = this.calculateInvestmentValue();
            if (investmentValue > 0) {
                const returnRate = (totalReturns / (investmentValue - totalReturns)) * 100;
                investmentReturnsChangeElement.textContent = `${returnRate >= 0 ? '+' : ''}${returnRate.toFixed(1)}%`;
                investmentReturnsChangeElement.className = returnRate >= 0 ? 'metric-change positive' : 'metric-change negative';
            } else {
                investmentReturnsChangeElement.textContent = '+0%';
            }
        }

        // Update spending velocity
        const spendingVelocity = this.calculateSpendingVelocity();
        const velocityElement = document.getElementById('spendingVelocity');
        if (velocityElement) {
            velocityElement.textContent = `₹${spendingVelocity.toFixed(2)}/day`;
        }
    }

    updateBudgetStatus() {
        const monthlyBudget = this.budgets.monthly || 0;
        const currentExpenses = this.calculateTotalExpenses();
        const progress = monthlyBudget > 0 ? (currentExpenses / monthlyBudget) * 100 : 0;
        
        const progressBar = document.getElementById('budgetProgress');
        const budgetStatus = document.getElementById('budgetStatus');
        const budgetStatusLive = document.getElementById('budgetStatusLive');
        const budgetProgressLive = document.getElementById('budgetProgressLive');
        
        progressBar.style.width = `${Math.min(progress, 100)}%`;
        
        if (monthlyBudget === 0) {
            budgetStatus.textContent = 'No budget set';
            budgetStatusLive.textContent = 'No Budget';
            budgetProgressLive.textContent = '0%';
        } else {
            budgetStatus.textContent = `₹${currentExpenses.toFixed(2)} / ₹${monthlyBudget.toFixed(2)}`;
            budgetStatusLive.textContent = progress > 100 ? 'Over Budget' : 'On Track';
            budgetProgressLive.textContent = `${progress.toFixed(1)}%`;
            
            if (progress > 100) {
                progressBar.style.background = 'var(--error)';
            } else if (progress > 80) {
                progressBar.style.background = 'var(--warning)';
            } else {
                progressBar.style.background = 'var(--gradient-primary)';
            }
        }
    }

    renderTransactions() {
        const transactionsList = document.getElementById('transactionsList');
        const filteredTransactions = this.getFilteredTransactions();
        
        transactionsList.innerHTML = '';
        
        if (filteredTransactions.length === 0) {
            transactionsList.innerHTML = '<div class="empty-state"><p>No transactions found</p></div>';
            return;
        }
        
        filteredTransactions.forEach(transaction => {
            const transactionElement = this.createTransactionElement(transaction);
            transactionsList.appendChild(transactionElement);
        });
    }

    createTransactionElement(transaction) {
        const div = document.createElement('div');
        div.className = `transaction-item ${transaction.type}`;
        
        const icon = transaction.type === 'income' ? 'fa-arrow-up' : 'fa-arrow-down';
        const iconClass = transaction.type === 'income' ? 'income' : 'expense';
        
        div.innerHTML = `
            <div class="transaction-icon ${iconClass}">
                <i class="fas ${icon}"></i>
            </div>
            <div class="transaction-details">
                <div class="transaction-title">${transaction.description}</div>
                <div class="transaction-category">${transaction.category}</div>
                <div class="transaction-date">${new Date(transaction.date).toLocaleDateString()}</div>
                ${transaction.tags.length > 0 ? `<div class="transaction-tags">${transaction.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}</div>` : ''}
            </div>
            <div class="transaction-amount ${transaction.type}">
                ${transaction.type === 'income' ? '+' : '-'}₹${transaction.amount.toFixed(2)}
            </div>
            <button class="delete-btn" onclick="app.deleteTransaction(${transaction.id})">
                <i class="fas fa-trash"></i>
            </button>
        `;
        
        return div;
    }

    getFilteredTransactions() {
        let filtered = [...this.transactions];
        
        const typeFilter = document.getElementById('filterType').value;
        const categoryFilter = document.getElementById('filterCategory').value;
        const searchTerm = document.getElementById('searchTransactions').value.toLowerCase();
        
        if (typeFilter !== 'all') {
            filtered = filtered.filter(t => t.type === typeFilter);
        }
        
        if (categoryFilter !== 'all') {
            filtered = filtered.filter(t => t.category === categoryFilter);
        }
        
        if (searchTerm) {
            filtered = filtered.filter(t => 
                t.description.toLowerCase().includes(searchTerm) ||
                t.category.toLowerCase().includes(searchTerm) ||
                t.tags.some(tag => tag.toLowerCase().includes(searchTerm))
            );
        }
        
        // Premium filters
        if (this.subscription.plan === 'pro') {
            const tagFilter = document.getElementById('filterTags').value;
            const amountFilter = document.getElementById('filterAmount').value;
            
            if (tagFilter) {
                filtered = filtered.filter(t => 
                    t.tags.some(tag => tag.toLowerCase().includes(tagFilter.toLowerCase()))
                );
            }
            
            if (amountFilter !== 'all') {
                switch (amountFilter) {
                    case 'low':
                        filtered = filtered.filter(t => t.amount < 1000);
                        break;
                    case 'medium':
                        filtered = filtered.filter(t => t.amount >= 1000 && t.amount <= 5000);
                        break;
                    case 'high':
                        filtered = filtered.filter(t => t.amount > 5000);
                        break;
                }
            }
        }
        
        return filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
    }

    filterTransactions() {
        this.renderTransactions();
    }

    updateCharts() {
        this.updateCategoryChart();
        this.updateMonthlyChart();
        
        if (this.subscription.plan === 'pro') {
            this.updateCashFlowChart();
        }
    }

    updateCategoryChart() {
        const ctx = document.getElementById('categoryChart');
        if (!ctx) return;
        
        const categoryData = {};
        this.transactions
            .filter(t => t.type === 'expense')
            .forEach(t => {
                categoryData[t.category] = (categoryData[t.category] || 0) + t.amount;
            });
        
        const labels = Object.keys(categoryData);
        const data = Object.values(categoryData);
        
        if (this.charts.categoryChart) {
            this.charts.categoryChart.destroy();
        }
        
        this.charts.categoryChart = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: labels,
                datasets: [{
                    data: data,
                    backgroundColor: [
                        '#6366f1', '#8b5cf6', '#a855f7', '#ec4899',
                        '#ef4444', '#f97316', '#f59e0b', '#eab308',
                        '#84cc16', '#22c55e', '#10b981', '#14b8a6'
                    ],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 20,
                            usePointStyle: true
                        }
                    }
                }
            }
        });
    }

    updateMonthlyChart() {
        const ctx = document.getElementById('monthlyChart');
        if (!ctx) return;
        
        const monthlyData = this.getMonthlyData();
        
        if (this.charts.monthlyChart) {
            this.charts.monthlyChart.destroy();
        }
        
        this.charts.monthlyChart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: monthlyData.labels,
                datasets: [
                    {
                        label: 'Income',
                        data: monthlyData.income,
                        backgroundColor: '#10b981',
                        borderColor: '#059669',
                        borderWidth: 1
                    },
                    {
                        label: 'Expenses',
                        data: monthlyData.expenses,
                        backgroundColor: '#ef4444',
                        borderColor: '#dc2626',
                        borderWidth: 1
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return '₹' + value.toLocaleString();
                            }
                        }
                    }
                },
                plugins: {
                    legend: {
                        position: 'top'
                    }
                }
            }
        });
    }

    updateCashFlowChart() {
        const ctx = document.getElementById('cashFlowChart');
        if (!ctx) return;
        
        const cashFlowData = this.getCashFlowData();
        
        if (this.charts.cashFlowChart) {
            this.charts.cashFlowChart.destroy();
        }
        
        this.charts.cashFlowChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: cashFlowData.labels,
                datasets: [{
                    label: 'Net Cash Flow',
                    data: cashFlowData.netFlow,
                    borderColor: '#6366f1',
                    backgroundColor: 'rgba(99, 102, 241, 0.1)',
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        ticks: {
                            callback: function(value) {
                                return '₹' + value.toLocaleString();
                            }
                        }
                    }
                }
            }
        });
    }

    getMonthlyData() {
        const months = [];
        const income = [];
        const expenses = [];
        
        for (let i = 5; i >= 0; i--) {
            const date = new Date();
            date.setMonth(date.getMonth() - i);
            const monthYear = date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
            months.push(monthYear);
            
            const monthTransactions = this.transactions.filter(t => {
                const tDate = new Date(t.date);
                return tDate.getMonth() === date.getMonth() && tDate.getFullYear() === date.getFullYear();
            });
            
            const monthIncome = monthTransactions
                .filter(t => t.type === 'income')
                .reduce((sum, t) => sum + t.amount, 0);
            
            const monthExpenses = monthTransactions
                .filter(t => t.type === 'expense')
                .reduce((sum, t) => sum + t.amount, 0);
            
            income.push(monthIncome);
            expenses.push(monthExpenses);
        }
        
        return { labels: months, income, expenses };
    }

    getCashFlowData() {
        const days = [];
        const netFlow = [];
        
        for (let i = 29; i >= 0; i--) {
            const date = new Date();
            date.setDate(date.getDate() - i);
            const dayStr = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
            days.push(dayStr);
            
            const dayTransactions = this.transactions.filter(t => {
                const tDate = new Date(t.date);
                return tDate.toDateString() === date.toDateString();
            });
            
            const dayIncome = dayTransactions
                .filter(t => t.type === 'income')
                .reduce((sum, t) => sum + t.amount, 0);
            
            const dayExpenses = dayTransactions
                .filter(t => t.type === 'expense')
                .reduce((sum, t) => sum + t.amount, 0);
            
            netFlow.push(dayIncome - dayExpenses);
        }
        
        return { labels: days, netFlow };
    }

    generateAIInsights() {
        if (this.subscription.plan !== 'pro') {
            this.showNotification('Upgrade to PRO to access AI Insights!', 'warning');
            return;
        }
        
        this.aiInsights = [];
        
        // AI-Powered Spending Pattern Analysis
        const spendingPattern = this.analyzeSpendingPattern();
        if (spendingPattern.anomaly) {
            this.aiInsights.push({
                type: 'warning',
                title: 'Unusual Spending Detected',
                message: spendingPattern.message
            });
        }
        
        // Spending pattern analysis
        const topCategory = this.getTopSpendingCategory();
        if (topCategory) {
            this.aiInsights.push({
                type: 'warning',
                title: 'High Spending Alert',
                message: `Your ${topCategory.category} expenses are ${topCategory.percentage}% of your total spending. Consider setting a budget for this category.`
            });
        }
        
        // Advanced Budget Analysis
        const budgetAnalysis = this.analyzeBudgetPerformance();
        if (budgetAnalysis.overBudget.length > 0) {
            this.aiInsights.push({
                type: 'warning',
                title: 'Budget Overruns Detected',
                message: `Categories over budget: ${budgetAnalysis.overBudget.join(', ')}. Consider reallocating funds.`
            });
        }
        
        // Savings analysis
        const savingsRate = this.calculateSavingsRate();
        if (savingsRate < 20) {
            this.aiInsights.push({
                type: 'warning',
                title: 'Low Savings Rate',
                message: `Your savings rate is ${savingsRate.toFixed(1)}%, below the recommended 20%. Consider reducing expenses or increasing income.`
            });
        } else {
            this.aiInsights.push({
                type: 'success',
                title: 'Great Savings!',
                message: `Your savings rate of ${savingsRate.toFixed(1)}% is excellent! Keep up the good work.`
            });
        }
        
        // Investment insights with AI recommendations
        const investmentValue = this.calculateInvestmentValue();
        if (investmentValue > 0) {
            const totalReturns = this.calculateTotalReturns();
            const returnRate = (totalReturns / (investmentValue - totalReturns)) * 100;
            
            if (returnRate > 15) {
                this.aiInsights.push({
                    type: 'success',
                    title: 'Excellent Returns!',
                    message: `Your investment portfolio is performing exceptionally well with ${returnRate.toFixed(1)}% returns. Consider rebalancing.`
                });
            } else if (returnRate < 5) {
                this.aiInsights.push({
                    type: 'warning',
                    title: 'Investment Performance',
                    message: `Your investments are returning ${returnRate.toFixed(1)}%. Consider diversifying your portfolio.`
                });
            }
            
            // AI investment recommendations
            const investmentRecommendation = this.generateInvestmentRecommendation();
            if (investmentRecommendation) {
                this.aiInsights.push({
                    type: 'info',
                    title: 'AI Investment Suggestion',
                    message: investmentRecommendation
                });
            }
        }
        
        // Financial health insights
        const financialScore = this.financialScore;
        if (financialScore >= 800) {
            this.aiInsights.push({
                type: 'success',
                title: 'Excellent Financial Health!',
                message: `Your financial score of ${financialScore} indicates excellent financial health. Keep maintaining these habits!`
            });
        } else if (financialScore < 600) {
            this.aiInsights.push({
                type: 'warning',
                title: 'Financial Health Alert',
                message: `Your financial score of ${financialScore} needs improvement. Focus on increasing savings and reducing debt.`
            });
        }
        
        // Emergency Fund Analysis
        const emergencyFund = this.analyzeEmergencyFund();
        if (emergencyFund.status === 'Needs Attention') {
            this.aiInsights.push({
                type: 'warning',
                title: 'Emergency Fund Alert',
                message: emergencyFund.recommendation
            });
        }
        
        // Tax Optimization Insights
        const taxSavings = this.calculateTaxSavings();
        if (taxSavings > 0) {
            this.aiInsights.push({
                type: 'info',
                title: 'Tax Savings Opportunity',
                message: `You could save up to ₹${taxSavings.toFixed(2)} in taxes through proper deductions and investments.`
            });
        }
        
        // Trend analysis
        const spendingTrend = this.analyzeSpendingTrend();
        if (spendingTrend.increasing) {
            this.aiInsights.push({
                type: 'warning',
                title: 'Spending Trend',
                message: `Your spending has increased by ${spendingTrend.percentage}% compared to last month. Review your expenses.`
            });
        }
        
        this.renderAIInsights();
        this.showNotification(`Generated ${this.aiInsights.length} AI insights!`, 'success');
    }

    getTopSpendingCategory() {
        const categoryTotals = {};
        const totalExpenses = this.calculateTotalExpenses();
        
        this.transactions
            .filter(t => t.type === 'expense')
            .forEach(t => {
                categoryTotals[t.category] = (categoryTotals[t.category] || 0) + t.amount;
            });
        
        const topCategory = Object.entries(categoryTotals)
            .sort(([,a], [,b]) => b - a)[0];
        
        if (topCategory && totalExpenses > 0) {
            return {
                category: topCategory[0],
                percentage: ((topCategory[1] / totalExpenses) * 100).toFixed(1)
            };
        }
        
        return null;
    }

    analyzeSpendingTrend() {
        const currentMonth = new Date().getMonth();
        const lastMonth = currentMonth === 0 ? 11 : currentMonth - 1;
        const currentYear = new Date().getFullYear();
        const lastYear = currentMonth === 0 ? currentYear - 1 : currentYear;
        
        const currentExpenses = this.calculateTotalExpenses();
        const lastMonthExpenses = this.transactions
            .filter(t => t.type === 'expense' && new Date(t.date).getMonth() === lastMonth && new Date(t.date).getFullYear() === lastYear)
            .reduce((total, t) => total + t.amount, 0);
        
        if (lastMonthExpenses === 0) return { increasing: false, percentage: 0 };
        
        const percentage = ((currentExpenses - lastMonthExpenses) / lastMonthExpenses) * 100;
        
        return {
            increasing: percentage > 0,
            percentage: Math.abs(percentage).toFixed(1)
        };
    }

    renderAIInsights() {
        const insightsContainer = document.getElementById('aiInsights');
        if (!insightsContainer) return;
        
        insightsContainer.innerHTML = '';
        
        this.aiInsights.forEach(insight => {
            const insightElement = document.createElement('div');
            insightElement.className = 'insight-card';
            
            const iconClass = insight.type === 'warning' ? 'fa-exclamation-triangle' : 'fa-thumbs-up';
            const iconColor = insight.type === 'warning' ? 'var(--gradient-accent)' : 'var(--gradient-secondary)';
            
            insightElement.innerHTML = `
                <div class="insight-icon" style="background: ${iconColor}">
                    <i class="fas ${iconClass}"></i>
                </div>
                <div class="insight-content">
                    <h4>${insight.title}</h4>
                    <p>${insight.message}</p>
                </div>
            `;
            
            insightsContainer.appendChild(insightElement);
        });
    }

    setMonthlyBudget() {
        const budgetInput = document.getElementById('monthlyBudget');
        const budget = parseFloat(budgetInput.value);
        
        if (budget > 0) {
            this.budgets.monthly = budget;
            this.saveData();
            this.updateBudgetStatus();
            this.showNotification('Monthly budget set successfully!', 'success');
            budgetInput.value = '';
        } else {
            this.showNotification('Please enter a valid budget amount.', 'error');
        }
    }

    addGoal() {
        const name = document.getElementById('goalName').value;
        const amount = parseFloat(document.getElementById('goalAmount').value);
        const deadline = document.getElementById('goalDeadline').value;
        const priority = document.getElementById('goalPriority').value;
        
        if (name && amount > 0) {
            const goal = {
                id: Date.now(),
                name,
                targetAmount: amount,
                currentAmount: 0,
                deadline,
                priority,
                createdAt: new Date().toISOString()
            };
            
            this.goals.push(goal);
            this.saveData();
            this.renderGoals();
            this.showNotification('Financial goal added successfully!', 'success');
            
            // Reset form
            document.getElementById('goalName').value = '';
            document.getElementById('goalAmount').value = '';
            document.getElementById('goalDeadline').value = '';
            document.getElementById('goalPriority').value = 'medium';
        } else {
            this.showNotification('Please fill in all required fields.', 'error');
        }
    }

    renderGoals() {
        const goalsList = document.getElementById('goalsList');
        if (!goalsList) return;
        
        goalsList.innerHTML = '';
        
        this.goals.forEach(goal => {
            const progress = (goal.currentAmount / goal.targetAmount) * 100;
            const daysLeft = goal.deadline ? Math.ceil((new Date(goal.deadline) - new Date()) / (1000 * 60 * 60 * 24)) : null;
            
            const goalElement = document.createElement('div');
            goalElement.className = 'goal-item';
            goalElement.innerHTML = `
                <div class="goal-info">
                    <h4>${goal.name}</h4>
                    <p>₹${goal.currentAmount.toFixed(2)} / ₹${goal.targetAmount.toFixed(2)}</p>
                    <div class="goal-progress">
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: ${Math.min(progress, 100)}%"></div>
                        </div>
                        <span>${progress.toFixed(1)}%</span>
                    </div>
                    ${daysLeft !== null ? `<p class="goal-deadline">${daysLeft > 0 ? `${daysLeft} days left` : 'Deadline passed'}</p>` : ''}
                </div>
                <div class="goal-actions">
                    <button onclick="app.updateGoalProgress(${goal.id})" class="btn btn-primary">Update Progress</button>
                    <button onclick="app.deleteGoal(${goal.id})" class="btn btn-secondary">Delete</button>
                </div>
            `;
            
            goalsList.appendChild(goalElement);
        });
    }

    updateGoalProgress(goalId) {
        const goal = this.goals.find(g => g.id === goalId);
        if (!goal) return;
        
        const newAmount = prompt(`Enter current amount for "${goal.name}":`, goal.currentAmount);
        if (newAmount !== null) {
            goal.currentAmount = parseFloat(newAmount) || 0;
            this.saveData();
            this.renderGoals();
            this.showNotification('Goal progress updated!', 'success');
        }
    }

    deleteGoal(goalId) {
        if (confirm('Are you sure you want to delete this goal?')) {
            this.goals = this.goals.filter(g => g.id !== goalId);
            this.saveData();
            this.renderGoals();
            this.showNotification('Goal deleted successfully!', 'success');
        }
    }

    deleteTransaction(transactionId) {
        if (confirm('Are you sure you want to delete this transaction?')) {
            this.transactions = this.transactions.filter(t => t.id !== transactionId);
            this.saveData();
            this.debounceUpdate();
            this.renderTransactions();
            this.updateCharts();
            this.showNotification('Transaction deleted successfully!', 'success');
        }
    }

    exportData() {
        const data = {
            transactions: this.transactions,
            budgets: this.budgets,
            goals: this.goals,
            exportDate: new Date().toISOString()
        };
        
        const dataStr = JSON.stringify(data, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        
        const link = document.createElement('a');
        link.href = URL.createObjectURL(dataBlob);
        link.download = `finflow-export-${new Date().toISOString().split('T')[0]}.json`;
        link.click();
        
        this.showNotification('Data exported successfully!', 'success');
    }

    upgradeToPro() {
        this.showEnhancedSubscriptionModal();
    }

    showEnhancedSubscriptionModal() {
        const modal = document.getElementById('subscriptionModal');
        const modalBody = modal.querySelector('.modal-body');
        
        modalBody.innerHTML = `
            <div class="enhanced-pricing">
                <div class="pricing-header">
                    <h3>Choose Your Plan</h3>
                    <div class="billing-toggle">
                        <span>Monthly</span>
                        <label class="switch">
                            <input type="checkbox" id="billingToggle">
                            <span class="slider"></span>
                        </label>
                        <span>Yearly <span class="save-badge">Save 20%</span></span>
                    </div>
                </div>
                
                <div class="pricing-cards">
                    <div class="pricing-card">
                        <div class="plan-header">
                            <h3>Free Plan</h3>
                            <div class="price">
                                <span class="amount">₹0</span>
                                <span class="period">/month</span>
                            </div>
                        </div>
                        <ul class="features-list">
                            <li><i class="fas fa-check"></i> Basic transaction tracking</li>
                            <li><i class="fas fa-check"></i> Simple charts & reports</li>
                            <li><i class="fas fa-check"></i> Local data storage</li>
                            <li><i class="fas fa-check"></i> Basic export functionality</li>
                            <li><i class="fas fa-check"></i> Up to 100 transactions</li>
                        </ul>
                        <button class="btn btn-secondary" disabled>Current Plan</button>
                    </div>
                    
                    <div class="pricing-card featured">
                        <div class="featured-badge">Most Popular</div>
                        <div class="plan-header">
                            <h3>Pro Plan</h3>
                            <div class="price">
                                <span class="amount" id="proPrice">₹299</span>
                                <span class="period">/month</span>
                            </div>
                        </div>
                        <ul class="features-list">
                            <li><i class="fas fa-check"></i> Everything in Free</li>
                            <li><i class="fas fa-check"></i> AI-powered insights</li>
                            <li><i class="fas fa-check"></i> Investment tracking</li>
                            <li><i class="fas fa-check"></i> Advanced analytics</li>
                            <li><i class="fas fa-check"></i> Goal tracking & planning</li>
                            <li><i class="fas fa-check"></i> Smart budget management</li>
                            <li><i class="fas fa-check"></i> Cloud backup & sync</li>
                            <li><i class="fas fa-check"></i> Priority support</li>
                            <li><i class="fas fa-check"></i> Tax optimization</li>
                            <li><i class="fas fa-check"></i> Up to 10,000 transactions</li>
                        </ul>
                        <button class="btn btn-primary" onclick="app.processSubscription('pro')">Upgrade to Pro</button>
                    </div>
                    
                    <div class="pricing-card">
                        <div class="plan-header">
                            <h3>Premium Plan</h3>
                            <div class="price">
                                <span class="amount" id="premiumPrice">₹599</span>
                                <span class="period">/month</span>
                            </div>
                        </div>
                        <ul class="features-list">
                            <li><i class="fas fa-check"></i> Everything in Pro</li>
                            <li><i class="fas fa-check"></i> Multiple accounts</li>
                            <li><i class="fas fa-check"></i> Financial advisor access</li>
                            <li><i class="fas fa-check"></i> Custom reports</li>
                            <li><i class="fas fa-check"></i> Social features</li>
                            <li><i class="fas fa-check"></i> Family sharing</li>
                            <li><i class="fas fa-check"></i> Premium content access</li>
                            <li><i class="fas fa-check"></i> Exclusive webinars</li>
                            <li><i class="fas fa-check"></i> Up to 100,000 transactions</li>
                        </ul>
                        <button class="btn btn-primary" onclick="app.processSubscription('premium')">Upgrade to Premium</button>
                    </div>
                </div>
                
                <div class="payment-section" id="paymentSection" style="display: none;">
                    <h4>Payment Information</h4>
                    <form id="paymentForm" class="payment-form">
                        <div class="form-row">
                            <div class="form-group">
                                <label for="cardNumber">Card Number</label>
                                <input type="text" id="cardNumber" placeholder="1234 5678 9012 3456" maxlength="19">
                            </div>
                            <div class="form-group">
                                <label for="expiryDate">Expiry Date</label>
                                <input type="text" id="expiryDate" placeholder="MM/YY" maxlength="5">
                            </div>
                        </div>
                        <div class="form-row">
                            <div class="form-group">
                                <label for="cvv">CVV</label>
                                <input type="text" id="cvv" placeholder="123" maxlength="3">
                            </div>
                            <div class="form-group">
                                <label for="cardName">Cardholder Name</label>
                                <input type="text" id="cardName" placeholder="John Doe">
                            </div>
                        </div>
                        <div class="form-actions">
                            <button type="submit" class="btn btn-primary">Complete Payment</button>
                            <button type="button" class="btn btn-secondary" onclick="app.hidePaymentSection()">Back to Plans</button>
                        </div>
                    </form>
                </div>
                
                <div class="guarantee-section">
                    <div class="guarantee-item">
                        <i class="fas fa-shield-alt"></i>
                        <span>30-day money-back guarantee</span>
                    </div>
                    <div class="guarantee-item">
                        <i class="fas fa-lock"></i>
                        <span>Secure payment processing</span>
                    </div>
                    <div class="guarantee-item">
                        <i class="fas fa-headset"></i>
                        <span>24/7 customer support</span>
                    </div>
                </div>
            </div>
        `;
        
        modal.style.display = 'block';
        this.setupBillingToggle();
        this.setupPaymentForm();
    }

    setupBillingToggle() {
        const toggle = document.getElementById('billingToggle');
        const proPrice = document.getElementById('proPrice');
        const premiumPrice = document.getElementById('premiumPrice');
        
        toggle.addEventListener('change', () => {
            if (toggle.checked) {
                // Yearly billing
                proPrice.textContent = '₹2,870';
                premiumPrice.textContent = '₹5,750';
            } else {
                // Monthly billing
                proPrice.textContent = '₹299';
                premiumPrice.textContent = '₹599';
            }
        });
    }

    setupPaymentForm() {
        const paymentForm = document.getElementById('paymentForm');
        const cardNumber = document.getElementById('cardNumber');
        const expiryDate = document.getElementById('expiryDate');
        
        // Format card number
        cardNumber.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\s/g, '').replace(/\D/g, '');
            value = value.replace(/(\d{4})/g, '$1 ').trim();
            e.target.value = value;
        });
        
        // Format expiry date
        expiryDate.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length >= 2) {
                value = value.slice(0, 2) + '/' + value.slice(2, 4);
            }
            e.target.value = value;
        });
        
        paymentForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.processPaymentForm();
        });
    }

    processSubscription(plan) {
        const paymentSection = document.getElementById('paymentSection');
        paymentSection.style.display = 'block';
        paymentSection.scrollIntoView({ behavior: 'smooth' });
        
        // Store selected plan
        this.selectedPlan = plan;
    }

    hidePaymentSection() {
        const paymentSection = document.getElementById('paymentSection');
        paymentSection.style.display = 'none';
    }

    processPaymentForm() {
        const cardNumber = document.getElementById('cardNumber').value;
        const expiryDate = document.getElementById('expiryDate').value;
        const cvv = document.getElementById('cvv').value;
        const cardName = document.getElementById('cardName').value;
        
        if (!cardNumber || !expiryDate || !cvv || !cardName) {
            this.showNotification('Please fill in all payment fields', 'error');
            return;
        }
        
        // Simulate payment processing
        this.showNotification('Processing payment...', 'info');
        
        setTimeout(() => {
            this.processPayment(this.selectedPlan, 'credit_card')
                .then(() => {
                    const modal = document.getElementById('subscriptionModal');
                    modal.style.display = 'none';
                    this.showNotification('Payment successful! Welcome to WealthFlow Pro!', 'success');
                })
                .catch(error => {
                    this.showNotification('Payment failed. Please try again.', 'error');
                });
        }, 2000);
    }

    updateSubscriptionStatus() {
        const planType = document.getElementById('planType');
        const subscriptionBadge = document.getElementById('subscriptionBadge');
        const upgradeBtn = document.getElementById('upgradeBtn');
        
        if (this.subscription.plan === 'pro') {
            planType.textContent = 'Pro Plan';
            subscriptionBadge.style.background = 'var(--gradient-accent)';
            upgradeBtn.style.display = 'none';
            
            // Enable premium features
            document.querySelectorAll('.premium-feature').forEach(el => {
                el.style.opacity = '1';
                el.style.pointerEvents = 'auto';
            });
        } else {
            planType.textContent = 'Free Plan';
            subscriptionBadge.style.background = 'var(--gradient-primary)';
            upgradeBtn.style.display = 'flex';
            
            // Disable premium features
            document.querySelectorAll('.premium-feature').forEach(el => {
                el.style.opacity = '0.7';
                el.style.pointerEvents = 'none';
            });
        }
    }

    showSubscriptionModal() {
        const modal = document.getElementById('subscriptionModal');
        if (this.subscription.plan === 'pro') {
            modal.style.display = 'none';
            this.showNotification('You are already a Pro user!', 'success');
        } else {
            modal.style.display = 'block';
        }
    }

    showQuickAddModal() {
        const modal = document.getElementById('quickAddModal');
        modal.style.display = 'block';
    }

    toggleTransactionForm() {
        const form = document.getElementById('addTransactionSection');
        form.style.display = form.style.display === 'none' ? 'block' : 'none';
    }

    toggleGoalForm() {
        const form = document.getElementById('goalsForm');
        form.style.display = form.style.display === 'none' ? 'block' : 'none';
    }

    createCategoryBudget() {
        const category = document.getElementById('budgetCategory')?.value;
        const amount = parseFloat(document.getElementById('budgetAmount')?.value);
        
        if (!category || !amount) {
            this.showNotification('Please enter both category and amount', 'error');
            return;
        }
        
        this.budgets[category] = amount;
        this.saveData();
        this.updateBudgetStatus();
        this.showNotification(`Budget set for ${category}: ₹${amount.toLocaleString()}`, 'success');
    }

    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
                <span>${message}</span>
            </div>
        `;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? 'var(--success)' : type === 'error' ? 'var(--error)' : 'var(--info)'};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: var(--radius-lg);
            box-shadow: var(--shadow-lg);
            z-index: 10000;
            transform: translateX(100%);
            transition: transform 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (document.body.contains(notification)) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }

    // AI-Powered Spending Pattern Analysis
    analyzeSpendingPattern() {
        const recentTransactions = this.transactions
            .filter(t => t.type === 'expense')
            .filter(t => {
                const transactionDate = new Date(t.date);
                const thirtyDaysAgo = new Date();
                thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
                return transactionDate >= thirtyDaysAgo;
            });

        if (recentTransactions.length < 5) return { anomaly: false };

        const dailySpending = {};
        recentTransactions.forEach(t => {
            const date = t.date;
            dailySpending[date] = (dailySpending[date] || 0) + t.amount;
        });

        const amounts = Object.values(dailySpending);
        const avg = amounts.reduce((a, b) => a + b, 0) / amounts.length;
        const max = Math.max(...amounts);
        const threshold = avg * 2;

        if (max > threshold) {
            const anomalyDate = Object.keys(dailySpending).find(date => dailySpending[date] === max);
            return {
                anomaly: true,
                message: `Unusual spending detected on ${anomalyDate} (₹${max.toFixed(2)}). This is ${(max/avg).toFixed(1)}x your average daily spending.`
            };
        }

        return { anomaly: false };
    }

    // AI-Powered Transaction Categorization
    categorizeTransaction(description, amount) {
        const keywords = {
            'Food & Dining': ['restaurant', 'food', 'dining', 'cafe', 'pizza', 'burger', 'coffee', 'lunch', 'dinner'],
            'Transportation': ['uber', 'lyft', 'taxi', 'gas', 'fuel', 'parking', 'metro', 'bus', 'train'],
            'Shopping': ['amazon', 'walmart', 'target', 'mall', 'store', 'shop', 'purchase', 'buy'],
            'Entertainment': ['netflix', 'spotify', 'movie', 'theater', 'concert', 'game', 'entertainment'],
            'Healthcare': ['pharmacy', 'doctor', 'medical', 'health', 'dental', 'vision', 'hospital'],
            'Education': ['school', 'university', 'course', 'book', 'education', 'tuition', 'student'],
            'Housing': ['rent', 'mortgage', 'home', 'apartment', 'utilities', 'electricity', 'water'],
            'Utilities': ['electricity', 'water', 'gas', 'internet', 'phone', 'utility', 'bill'],
            'Insurance': ['insurance', 'premium', 'policy', 'coverage'],
            'Taxes': ['tax', 'irs', 'government', 'filing'],
            'Investment': ['investment', 'stock', 'fund', 'portfolio', 'trading', 'brokerage'],
            'Salary': ['salary', 'payroll', 'income', 'wage', 'payment'],
            'Freelance': ['freelance', 'contract', 'consulting', 'project'],
            'Business': ['business', 'revenue', 'sales', 'income'],
            'Rental Income': ['rental', 'property', 'lease', 'tenant'],
            'Dividends': ['dividend', 'interest', 'return', 'yield']
        };

        const lowerDescription = description.toLowerCase();
        
        for (const [category, categoryKeywords] of Object.entries(keywords)) {
            if (categoryKeywords.some(keyword => lowerDescription.includes(keyword))) {
                return category;
            }
        }

        // Amount-based categorization for uncategorized transactions
        if (amount > 1000) return 'Housing';
        if (amount > 500) return 'Shopping';
        if (amount > 100) return 'Food & Dining';
        return 'Other';
    }

    // Real-time Bank Integration Simulation
    simulateBankSync() {
        const mockTransactions = [
            { description: 'Salary Deposit', amount: 50000, type: 'income', category: 'Salary', date: new Date().toISOString().split('T')[0] },
            { description: 'Grocery Store', amount: 2500, type: 'expense', category: 'Food & Dining', date: new Date().toISOString().split('T')[0] },
            { description: 'Uber Ride', amount: 350, type: 'expense', category: 'Transportation', date: new Date().toISOString().split('T')[0] },
            { description: 'Netflix Subscription', amount: 499, type: 'expense', category: 'Entertainment', date: new Date().toISOString().split('T')[0] }
        ];

        mockTransactions.forEach(transaction => {
            // Auto-categorize using AI
            transaction.category = this.categorizeTransaction(transaction.description, transaction.amount);
            transaction.id = Date.now() + Math.random();
            this.transactions.push(transaction);
        });

        this.updateDashboard();
        this.renderTransactions();
        this.showNotification('Bank sync completed! 4 new transactions imported and auto-categorized.', 'success');
    }

    // Advanced Budgeting with Envelope System
    createEnvelopeBudget() {
        const totalIncome = this.calculateTotalIncome();
        const envelopeCategories = {
            'Housing': 0.3,
            'Food & Dining': 0.15,
            'Transportation': 0.1,
            'Entertainment': 0.05,
            'Healthcare': 0.1,
            'Savings': 0.2,
            'Other': 0.1
        };

        this.budgets.envelopes = {};
        Object.entries(envelopeCategories).forEach(([category, percentage]) => {
            this.budgets.envelopes[category] = totalIncome * percentage;
        });

        this.saveData();
        this.showNotification('Envelope budget created based on your income!', 'success');
    }

    // Smart Budget Recommendations
    generateBudgetRecommendations() {
        const totalIncome = this.calculateTotalIncome();
        const recommendations = {
            'Housing': Math.min(totalIncome * 0.3, 30000),
            'Food & Dining': Math.min(totalIncome * 0.15, 15000),
            'Transportation': Math.min(totalIncome * 0.1, 10000),
            'Entertainment': Math.min(totalIncome * 0.05, 5000),
            'Healthcare': Math.min(totalIncome * 0.1, 10000),
            'Savings': Math.max(totalIncome * 0.2, 10000),
            'Emergency Fund': Math.max(totalIncome * 0.1, 5000)
        };

        return recommendations;
    }

    // Tax Optimization Features
    calculateTaxSavings() {
        const totalIncome = this.calculateTotalIncome();
        const investments = this.calculateInvestmentValue();
        const taxDeductibleExpenses = this.transactions
            .filter(t => ['Healthcare', 'Education', 'Insurance'].includes(t.category))
            .reduce((sum, t) => sum + t.amount, 0);

        const taxSavings = (investments * 0.1) + (taxDeductibleExpenses * 0.3);
        return Math.min(taxSavings, totalIncome * 0.3);
    }

    // Advanced Analytics
    generateAdvancedAnalytics() {
        const analytics = {
            spendingVelocity: this.calculateSpendingVelocity(),
            cashFlowProjection: this.projectCashFlow(),
            debtToIncomeRatio: this.calculateDebtRatio(),
            investmentDiversification: this.analyzeInvestmentDiversification(),
            emergencyFundStatus: this.analyzeEmergencyFund()
        };

        return analytics;
    }

    calculateSpendingVelocity() {
        const recentTransactions = this.transactions
            .filter(t => t.type === 'expense')
            .filter(t => {
                const transactionDate = new Date(t.date);
                const sevenDaysAgo = new Date();
                sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
                return transactionDate >= sevenDaysAgo;
            });

        const totalSpent = recentTransactions.reduce((sum, t) => sum + t.amount, 0);
        return totalSpent / 7; // Daily spending rate
    }

    projectCashFlow() {
        const currentBalance = this.calculateTotalBalance();
        const monthlyIncome = this.calculateTotalIncome();
        const monthlyExpenses = this.calculateTotalExpenses();
        const netMonthly = monthlyIncome - monthlyExpenses;

        return {
            current: currentBalance,
            oneMonth: currentBalance + netMonthly,
            threeMonths: currentBalance + (netMonthly * 3),
            sixMonths: currentBalance + (netMonthly * 6)
        };
    }

    analyzeInvestmentDiversification() {
        if (this.investments.length === 0) return { score: 0, recommendation: 'Start investing to build wealth' };

        const categories = {};
        this.investments.forEach(inv => {
            categories[inv.category] = (categories[inv.category] || 0) + inv.currentValue;
        });

        const totalValue = Object.values(categories).reduce((sum, val) => sum + val, 0);
        const diversification = Object.keys(categories).length;
        
        let score = Math.min(diversification * 20, 100);
        let recommendation = '';

        if (score >= 80) {
            recommendation = 'Excellent diversification! Your portfolio is well-balanced.';
        } else if (score >= 60) {
            recommendation = 'Good diversification. Consider adding more asset classes.';
        } else {
            recommendation = 'Limited diversification. Consider diversifying across more categories.';
        }

        return { score, recommendation, categories };
    }

    analyzeEmergencyFund() {
        const monthlyExpenses = this.calculateTotalExpenses();
        const currentBalance = this.calculateTotalBalance();
        const emergencyFundRatio = currentBalance / monthlyExpenses;

        let status = '';
        let recommendation = '';

        if (emergencyFundRatio >= 6) {
            status = 'Excellent';
            recommendation = 'Your emergency fund is well-funded. Consider investing excess funds.';
        } else if (emergencyFundRatio >= 3) {
            status = 'Good';
            recommendation = 'Your emergency fund is adequate. Aim for 6 months of expenses.';
        } else {
            status = 'Needs Attention';
            recommendation = 'Build your emergency fund to cover 3-6 months of expenses.';
        }

        return { status, ratio: emergencyFundRatio, recommendation };
    }

    loadData() {
        const savedData = localStorage.getItem('finflowData');
        if (savedData) {
            const data = JSON.parse(savedData);
            this.transactions = data.transactions || [];
            this.budgets = data.budgets || {};
            this.goals = data.goals || [];
            this.subscription = data.subscription || this.subscription;
            this.revenueStreams = data.revenueStreams || this.revenueStreams;
            this.paymentMethods = data.paymentMethods || [];
            this.invoiceHistory = data.invoiceHistory || [];
            this.usageMetrics = data.usageMetrics || this.usageMetrics;
            this.affiliateProgram = data.affiliateProgram || this.affiliateProgram;
            this.premiumContent = data.premiumContent || this.premiumContent;
            this.referralProgram = data.referralProgram || this.referralProgram;
            this.marketplace = data.marketplace || this.marketplace;
        }
        
        // Load sample data if no transactions exist
        if (this.transactions.length === 0) {
            this.loadSampleData();
        }
    }

    saveData() {
        const data = {
            transactions: this.transactions,
            budgets: this.budgets,
            goals: this.goals,
            subscription: this.subscription,
            revenueStreams: this.revenueStreams,
            paymentMethods: this.paymentMethods,
            invoiceHistory: this.invoiceHistory,
            usageMetrics: this.usageMetrics,
            affiliateProgram: this.affiliateProgram,
            premiumContent: this.premiumContent,
            referralProgram: this.referralProgram,
            marketplace: this.marketplace
        };
        localStorage.setItem('finflowData', JSON.stringify(data));
    }

    loadSampleData() {
        const sampleTransactions = [
            {
                id: 1,
                description: 'Salary',
                amount: 50000,
                type: 'income',
                category: 'Salary',
                date: '2024-01-15',
                tags: ['monthly'],
                timestamp: '2024-01-15T10:00:00.000Z'
            },
            {
                id: 2,
                description: 'Grocery Shopping',
                amount: 2500,
                type: 'expense',
                category: 'Food & Dining',
                date: '2024-01-16',
                tags: ['essential'],
                timestamp: '2024-01-16T14:30:00.000Z'
            },
            {
                id: 3,
                description: 'Fuel',
                amount: 1200,
                type: 'expense',
                category: 'Transportation',
                date: '2024-01-17',
                tags: ['transport'],
                timestamp: '2024-01-17T09:15:00.000Z'
            },
            {
                id: 4,
                description: 'Movie Tickets',
                amount: 800,
                type: 'expense',
                category: 'Entertainment',
                date: '2024-01-18',
                tags: ['leisure'],
                timestamp: '2024-01-18T20:00:00.000Z'
            },
            {
                id: 5,
                description: 'Freelance Project',
                amount: 15000,
                type: 'income',
                category: 'Freelance',
                date: '2024-01-19',
                tags: ['project'],
                timestamp: '2024-01-19T16:45:00.000Z'
            }
        ];
        
        this.transactions = sampleTransactions;
        this.budgets.monthly = 30000;
        
        this.saveData();
    }

    // Revenue & Monetization Methods
    initializeRevenueFeatures() {
        this.setupSubscriptionPlans();
        this.setupAffiliateProgram();
        this.setupPremiumContent();
        this.setupReferralProgram();
        this.setupMarketplace();
        this.trackRevenueMetrics();
    }

    setupSubscriptionPlans() {
        this.subscriptionPlans = {
            free: {
                name: 'Free Plan',
                price: 0,
                features: ['basic_tracking', 'simple_charts', 'local_storage', 'basic_export'],
                limits: {
                    transactions: 100,
                    charts: 2,
                    export: 1
                }
            },
            pro: {
                name: 'Pro Plan',
                price: 299,
                features: [
                    'basic_tracking', 'simple_charts', 'local_storage', 'basic_export',
                    'advanced_analytics', 'ai_insights', 'goal_tracking', 'category_budgets',
                    'cloud_backup', 'priority_support', 'investment_tracking', 'tax_optimization'
                ],
                limits: {
                    transactions: 10000,
                    charts: 10,
                    export: 50
                }
            },
            premium: {
                name: 'Premium Plan',
                price: 599,
                features: [
                    'basic_tracking', 'simple_charts', 'local_storage', 'basic_export',
                    'advanced_analytics', 'ai_insights', 'goal_tracking', 'category_budgets',
                    'cloud_backup', 'priority_support', 'investment_tracking', 'tax_optimization',
                    'multiple_accounts', 'financial_advisor', 'custom_reports', 'family_sharing',
                    'social_features', 'premium_content', 'exclusive_webinars'
                ],
                limits: {
                    transactions: 100000,
                    charts: 50,
                    export: 500
                }
            }
        };
    }

    setupAffiliateProgram() {
        this.affiliateProgram = {
            commissionRate: 0.15, // 15% commission
            minimumPayout: 1000,
            referralCode: this.generateReferralCode(),
            partners: [
                {
                    name: 'Investment Platform',
                    commission: 0.20,
                    description: 'Earn 20% commission on investment referrals'
                },
                {
                    name: 'Insurance Provider',
                    commission: 0.25,
                    description: 'Earn 25% commission on insurance referrals'
                },
                {
                    name: 'Credit Card Company',
                    commission: 0.10,
                    description: 'Earn 10% commission on credit card referrals'
                }
            ]
        };
    }

    setupPremiumContent() {
        this.premiumContent = {
            courses: [
                {
                    id: 1,
                    title: 'Master Your Finances',
                    price: 999,
                    duration: '6 weeks',
                    description: 'Complete financial literacy course',
                    enrolled: 1250,
                    rating: 4.8
                },
                {
                    id: 2,
                    title: 'Investment Fundamentals',
                    price: 1499,
                    duration: '8 weeks',
                    description: 'Learn stock market basics',
                    enrolled: 890,
                    rating: 4.9
                },
                {
                    id: 3,
                    title: 'Tax Optimization',
                    price: 799,
                    duration: '4 weeks',
                    description: 'Maximize your tax savings',
                    enrolled: 2100,
                    rating: 4.7
                }
            ],
            webinars: [
                {
                    id: 1,
                    title: 'Market Analysis Q1 2024',
                    price: 299,
                    date: '2024-03-15',
                    duration: '2 hours',
                    attendees: 450
                },
                {
                    id: 2,
                    title: 'Retirement Planning',
                    price: 199,
                    date: '2024-03-22',
                    duration: '1.5 hours',
                    attendees: 320
                }
            ],
            consultations: [
                {
                    id: 1,
                    title: 'Personal Financial Review',
                    price: 1499,
                    duration: '1 hour',
                    advisor: 'Certified Financial Planner',
                    available: true
                },
                {
                    id: 2,
                    title: 'Investment Portfolio Review',
                    price: 999,
                    duration: '45 minutes',
                    advisor: 'Investment Specialist',
                    available: true
                }
            ]
        };
    }

    setupReferralProgram() {
        this.referralProgram = {
            rewards: [
                {
                    type: 'subscription_discount',
                    value: 50,
                    description: '₹50 off next month for each referral'
                },
                {
                    type: 'premium_feature',
                    value: '1_month_pro',
                    description: '1 month free Pro access for 3 referrals'
                },
                {
                    type: 'cash_reward',
                    value: 100,
                    description: '₹100 cash reward for 5 successful referrals'
                }
            ],
            referralHistory: [],
            totalEarnings: 0
        };
    }

    setupMarketplace() {
        this.marketplace = {
            products: [
                {
                    id: 1,
                    name: 'Financial Planning Template',
                    price: 199,
                    category: 'Templates',
                    description: 'Excel template for comprehensive financial planning',
                    sales: 45
                },
                {
                    id: 2,
                    name: 'Budget Tracker App',
                    price: 99,
                    category: 'Apps',
                    description: 'Mobile app for budget tracking',
                    sales: 120
                }
            ],
            services: [
                {
                    id: 1,
                    name: 'Custom Financial Dashboard',
                    price: 2999,
                    category: 'Development',
                    description: 'Custom dashboard development for businesses',
                    bookings: 8
                },
                {
                    id: 2,
                    name: 'Financial Data Analysis',
                    price: 1499,
                    category: 'Analysis',
                    description: 'Deep financial data analysis and insights',
                    bookings: 15
                }
            ]
        };
    }

    generateReferralCode() {
        return 'WF' + Math.random().toString(36).substr(2, 8).toUpperCase();
    }

    trackRevenueMetrics() {
        // Track subscription revenue
        this.revenueStreams.subscriptions.monthly = this.calculateMonthlySubscriptionRevenue();
        this.revenueStreams.subscriptions.yearly = this.calculateYearlySubscriptionRevenue();
        this.revenueStreams.subscriptions.total = this.revenueStreams.subscriptions.monthly + this.revenueStreams.subscriptions.yearly;

        // Track affiliate revenue
        this.revenueStreams.affiliateRevenue.total = this.calculateAffiliateRevenue();

        // Track premium content revenue
        const premiumContentRevenue = this.calculatePremiumContentRevenue();
        
        // Update total revenue
        this.totalRevenue = this.revenueStreams.subscriptions.total + 
                           this.revenueStreams.affiliateRevenue.total + 
                           premiumContentRevenue;

        this.saveData();
    }

    calculateMonthlySubscriptionRevenue() {
        // Simulate subscription revenue based on user base
        const userBase = 10000; // Simulated user base
        const conversionRate = 0.08; // 8% conversion rate
        const proUsers = userBase * conversionRate * 0.7; // 70% Pro users
        const premiumUsers = userBase * conversionRate * 0.3; // 30% Premium users
        
        return (proUsers * 299) + (premiumUsers * 599);
    }

    calculateYearlySubscriptionRevenue() {
        // Simulate yearly subscriptions with discount
        const yearlyDiscount = 0.2; // 20% discount for yearly
        const yearlyProPrice = 299 * 12 * (1 - yearlyDiscount);
        const yearlyPremiumPrice = 599 * 12 * (1 - yearlyDiscount);
        
        const userBase = 10000;
        const conversionRate = 0.05; // 5% yearly conversion
        const proUsers = userBase * conversionRate * 0.7;
        const premiumUsers = userBase * conversionRate * 0.3;
        
        return (proUsers * yearlyProPrice) + (premiumUsers * yearlyPremiumPrice);
    }

    calculateAffiliateRevenue() {
        // Simulate affiliate revenue
        const baseRevenue = 50000; // Base monthly revenue
        const growthRate = 0.15; // 15% monthly growth
        const months = new Date().getMonth() + 1;
        
        return baseRevenue * Math.pow(1 + growthRate, months);
    }

    calculatePremiumContentRevenue() {
        let totalRevenue = 0;
        
        // Course revenue
        this.premiumContent.courses.forEach(course => {
            totalRevenue += course.enrolled * course.price;
        });
        
        // Webinar revenue
        this.premiumContent.webinars.forEach(webinar => {
            totalRevenue += webinar.attendees * webinar.price;
        });
        
        // Consultation revenue
        this.premiumContent.consultations.forEach(consultation => {
            totalRevenue += consultation.bookings * consultation.price;
        });
        
        return totalRevenue;
    }

    processPayment(plan, paymentMethod) {
        return new Promise((resolve, reject) => {
            // Simulate payment processing
            this.showNotification('Processing payment...', 'info');
            
            setTimeout(() => {
                try {
                    const planDetails = this.subscriptionPlans[plan];
                    const amount = planDetails.price;
                    
                    // Create payment record
                    const payment = {
                        id: Date.now(),
                        plan: plan,
                        amount: amount,
                        paymentMethod: paymentMethod,
                        status: 'completed',
                        date: new Date().toISOString(),
                        transactionId: 'TXN_' + Math.random().toString(36).substr(2, 9).toUpperCase()
                    };
                    
                    // Update subscription
                    this.subscription.plan = plan;
                    this.subscription.features = planDetails.features;
                    this.subscription.paymentMethod = paymentMethod;
                    this.subscription.nextBillingDate = this.calculateNextBillingDate();
                    
                    // Add to invoice history
                    this.invoiceHistory.push(payment);
                    
                    // Track revenue
                    this.trackRevenueMetrics();
                    
                    this.saveData();
                    this.updateSubscriptionStatus();
                    
                    this.showNotification(`Payment successful! Welcome to ${planDetails.name}!`, 'success');
                    resolve(payment);
                    
                } catch (error) {
                    this.showNotification('Payment failed. Please try again.', 'error');
                    reject(error);
                }
            }, 2000);
        });
    }

    calculateNextBillingDate() {
        const nextDate = new Date();
        nextDate.setMonth(nextDate.getMonth() + 1);
        return nextDate.toISOString();
    }

    generateInvoice(paymentId) {
        const payment = this.invoiceHistory.find(p => p.id === paymentId);
        if (!payment) return null;
        
        const planDetails = this.subscriptionPlans[payment.plan];
        
        return {
            invoiceNumber: 'INV-' + payment.transactionId,
            date: payment.date,
            dueDate: payment.date,
            customer: {
                name: 'WealthFlow Pro User',
                email: 'user@wealthflowpro.com'
            },
            items: [
                {
                    description: `${planDetails.name} - Monthly Subscription`,
                    quantity: 1,
                    unitPrice: payment.amount,
                    total: payment.amount
                }
            ],
            subtotal: payment.amount,
            tax: payment.amount * 0.18, // 18% GST
            total: payment.amount * 1.18,
            paymentMethod: payment.paymentMethod,
            status: payment.status
        };
    }

    trackUserEngagement() {
        // Track feature usage
        this.usageMetrics.featureUsage = {
            dashboard: 85,
            transactions: 92,
            budgets: 67,
            investments: 45,
            analytics: 38,
            ai_insights: 42
        };
        
        // Track conversion rates
        this.usageMetrics.conversionRates = {
            free_to_pro: 8.5,
            pro_to_premium: 12.3,
            trial_to_paid: 15.7
        };
        
        // Simulate user growth
        this.usageMetrics.dailyActiveUsers = 8500;
        this.usageMetrics.monthlyActiveUsers = 25000;
    }

    showRevenueDashboard() {
        const revenueData = {
            totalRevenue: this.totalRevenue || 0,
            monthlyRecurring: this.revenueStreams.subscriptions.monthly,
            yearlyRecurring: this.revenueStreams.subscriptions.yearly,
            affiliateRevenue: this.revenueStreams.affiliateRevenue.total,
            premiumContent: this.calculatePremiumContentRevenue(),
            userMetrics: this.usageMetrics
        };
        
        this.renderRevenueDashboard(revenueData);
    }

    renderRevenueDashboard(data) {
        const revenueSection = document.getElementById('revenue-dashboard');
        if (!revenueSection) return;
        
        revenueSection.innerHTML = `
            <div class="revenue-overview">
                <h3>Revenue Overview</h3>
                <div class="revenue-metrics">
                    <div class="revenue-card">
                        <h4>Total Revenue</h4>
                        <p>₹${(data.totalRevenue / 100000).toFixed(1)}L</p>
                        <span>+15% vs last month</span>
                    </div>
                    <div class="revenue-card">
                        <h4>Monthly Recurring</h4>
                        <p>₹${(data.monthlyRecurring / 1000).toFixed(0)}K</p>
                        <span>+8% vs last month</span>
                    </div>
                    <div class="revenue-card">
                        <h4>Affiliate Revenue</h4>
                        <p>₹${(data.affiliateRevenue / 1000).toFixed(0)}K</p>
                        <span>+25% vs last month</span>
                    </div>
                    <div class="revenue-card">
                        <h4>Premium Content</h4>
                        <p>₹${(data.premiumContent / 1000).toFixed(0)}K</p>
                        <span>+12% vs last month</span>
                    </div>
                </div>
            </div>
        `;
    }

    // Affiliate Marketing Features
    showAffiliateDashboard() {
        const affiliateSection = document.getElementById('affiliate-dashboard');
        if (!affiliateSection) return;
        
        affiliateSection.innerHTML = `
            <div class="affiliate-overview">
                <h3>Affiliate Program</h3>
                <div class="affiliate-stats">
                    <div class="affiliate-card">
                        <h4>Your Referral Code</h4>
                        <div class="referral-code">
                            <span>${this.affiliateProgram.referralCode}</span>
                            <button onclick="app.copyReferralCode()" class="btn btn-secondary">
                                <i class="fas fa-copy"></i> Copy
                            </button>
                        </div>
                    </div>
                    <div class="affiliate-card">
                        <h4>Total Earnings</h4>
                        <p>₹${this.referralProgram.totalEarnings.toFixed(2)}</p>
                        <span>Lifetime earnings</span>
                    </div>
                    <div class="affiliate-card">
                        <h4>Active Referrals</h4>
                        <p>${this.referralProgram.referralHistory.length}</p>
                        <span>Successful referrals</span>
                    </div>
                </div>
                
                <div class="partner-programs">
                    <h4>Partner Programs</h4>
                    <div class="partner-grid">
                        ${this.affiliateProgram.partners.map(partner => `
                            <div class="partner-card">
                                <h5>${partner.name}</h5>
                                <p>${partner.description}</p>
                                <div class="commission-rate">
                                    <span>${(partner.commission * 100)}% Commission</span>
                                </div>
                                <button class="btn btn-primary" onclick="app.joinPartnerProgram('${partner.name}')">
                                    Join Program
                                </button>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
    }

    copyReferralCode() {
        navigator.clipboard.writeText(this.affiliateProgram.referralCode);
        this.showNotification('Referral code copied to clipboard!', 'success');
    }

    joinPartnerProgram(partnerName) {
        this.showNotification(`Application submitted for ${partnerName}!`, 'success');
        // Simulate partner program application
        setTimeout(() => {
            this.showNotification(`Welcome to ${partnerName} partner program!`, 'success');
        }, 2000);
    }

    // Premium Content Features
    showPremiumContent() {
        const contentSection = document.getElementById('premium-content');
        if (!contentSection) return;
        
        contentSection.innerHTML = `
            <div class="premium-content-overview">
                <h3>Premium Learning Center</h3>
                
                <div class="content-section">
                    <h4>Financial Courses</h4>
                    <div class="courses-grid">
                        ${this.premiumContent.courses.map(course => `
                            <div class="course-card">
                                <div class="course-header">
                                    <h5>${course.title}</h5>
                                    <div class="course-rating">
                                        <i class="fas fa-star"></i>
                                        <span>${course.rating}</span>
                                    </div>
                                </div>
                                <p>${course.description}</p>
                                <div class="course-meta">
                                    <span><i class="fas fa-clock"></i> ${course.duration}</span>
                                    <span><i class="fas fa-users"></i> ${course.enrolled} enrolled</span>
                                </div>
                                <div class="course-price">
                                    <span class="price">₹${course.price}</span>
                                    <button class="btn btn-primary" onclick="app.purchaseCourse(${course.id})">
                                        Enroll Now
                                    </button>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                <div class="content-section">
                    <h4>Live Webinars</h4>
                    <div class="webinars-grid">
                        ${this.premiumContent.webinars.map(webinar => `
                            <div class="webinar-card">
                                <div class="webinar-header">
                                    <h5>${webinar.title}</h5>
                                    <div class="webinar-date">
                                        <i class="fas fa-calendar"></i>
                                        <span>${new Date(webinar.date).toLocaleDateString()}</span>
                                    </div>
                                </div>
                                <p>${webinar.duration} • ${webinar.attendees} attendees</p>
                                <div class="webinar-price">
                                    <span class="price">₹${webinar.price}</span>
                                    <button class="btn btn-primary" onclick="app.registerWebinar(${webinar.id})">
                                        Register
                                    </button>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                <div class="content-section">
                    <h4>Expert Consultations</h4>
                    <div class="consultations-grid">
                        ${this.premiumContent.consultations.map(consultation => `
                            <div class="consultation-card">
                                <div class="consultation-header">
                                    <h5>${consultation.title}</h5>
                                    <div class="advisor-info">
                                        <i class="fas fa-user-tie"></i>
                                        <span>${consultation.advisor}</span>
                                    </div>
                                </div>
                                <p>${consultation.duration} session</p>
                                <div class="consultation-price">
                                    <span class="price">₹${consultation.price}</span>
                                    <button class="btn btn-primary" onclick="app.bookConsultation(${consultation.id})">
                                        Book Session
                                    </button>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
    }

    purchaseCourse(courseId) {
        const course = this.premiumContent.courses.find(c => c.id === courseId);
        if (!course) return;
        
        this.showNotification(`Processing enrollment for ${course.title}...`, 'info');
        
        setTimeout(() => {
            this.showNotification(`Successfully enrolled in ${course.title}!`, 'success');
            // Track revenue
            this.trackRevenueMetrics();
        }, 1500);
    }

    registerWebinar(webinarId) {
        const webinar = this.premiumContent.webinars.find(w => w.id === webinarId);
        if (!webinar) return;
        
        this.showNotification(`Registering for ${webinar.title}...`, 'info');
        
        setTimeout(() => {
            this.showNotification(`Successfully registered for ${webinar.title}!`, 'success');
            // Track revenue
            this.trackRevenueMetrics();
        }, 1500);
    }

    bookConsultation(consultationId) {
        const consultation = this.premiumContent.consultations.find(c => c.id === consultationId);
        if (!consultation) return;
        
        this.showNotification(`Booking consultation with ${consultation.advisor}...`, 'info');
        
        setTimeout(() => {
            this.showNotification(`Consultation booked! You'll receive a confirmation email.`, 'success');
            // Track revenue
            this.trackRevenueMetrics();
        }, 1500);
    }

    // Marketplace Features
    showMarketplace() {
        const marketplaceSection = document.getElementById('marketplace');
        if (!marketplaceSection) return;
        
        marketplaceSection.innerHTML = `
            <div class="marketplace-overview">
                <h3>Financial Marketplace</h3>
                
                <div class="marketplace-section">
                    <h4>Digital Products</h4>
                    <div class="products-grid">
                        ${this.marketplace.products.map(product => `
                            <div class="product-card">
                                <div class="product-header">
                                    <h5>${product.name}</h5>
                                    <span class="category">${product.category}</span>
                                </div>
                                <p>${product.description}</p>
                                <div class="product-meta">
                                    <span><i class="fas fa-download"></i> ${product.sales} sold</span>
                                </div>
                                <div class="product-price">
                                    <span class="price">₹${product.price}</span>
                                    <button class="btn btn-primary" onclick="app.purchaseProduct(${product.id})">
                                        Buy Now
                                    </button>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                <div class="marketplace-section">
                    <h4>Professional Services</h4>
                    <div class="services-grid">
                        ${this.marketplace.services.map(service => `
                            <div class="service-card">
                                <div class="service-header">
                                    <h5>${service.name}</h5>
                                    <span class="category">${service.category}</span>
                                </div>
                                <p>${service.description}</p>
                                <div class="service-meta">
                                    <span><i class="fas fa-calendar-check"></i> ${service.bookings} bookings</span>
                                </div>
                                <div class="service-price">
                                    <span class="price">₹${service.price}</span>
                                    <button class="btn btn-primary" onclick="app.bookService(${service.id})">
                                        Book Service
                                    </button>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
    }

    purchaseProduct(productId) {
        const product = this.marketplace.products.find(p => p.id === productId);
        if (!product) return;
        
        this.showNotification(`Processing purchase for ${product.name}...`, 'info');
        
        setTimeout(() => {
            this.showNotification(`Successfully purchased ${product.name}! Download link sent to your email.`, 'success');
            // Track revenue
            this.trackRevenueMetrics();
        }, 1500);
    }

    bookService(serviceId) {
        const service = this.marketplace.services.find(s => s.id === serviceId);
        if (!service) return;
        
        this.showNotification(`Booking ${service.name}...`, 'info');
        
        setTimeout(() => {
            this.showNotification(`Service booked! You'll receive a confirmation email.`, 'success');
            // Track revenue
            this.trackRevenueMetrics();
        }, 1500);
    }

    // Social Finance Features
    createFinancialChallenge() {
        const challengeName = prompt('Enter challenge name:');
        if (!challengeName) return;
        
        const challengeAmount = prompt('Enter target amount (₹):');
        if (!challengeAmount || isNaN(challengeAmount)) return;
        
        const challenge = {
            id: Date.now(),
            name: challengeName,
            targetAmount: parseFloat(challengeAmount),
            currentAmount: 0,
            participants: 1,
            createdBy: 'You',
            createdAt: new Date().toISOString(),
            status: 'active'
        };
        
        this.challenges.push(challenge);
        this.saveData();
        this.renderChallenges();
        this.showNotification('Financial challenge created successfully!', 'success');
    }

    renderChallenges() {
        const challengesList = document.getElementById('challengesList');
        if (!challengesList) return;
        
        challengesList.innerHTML = '';
        
        this.challenges.forEach(challenge => {
            const progress = (challenge.currentAmount / challenge.targetAmount) * 100;
            
            const challengeElement = document.createElement('div');
            challengeElement.className = 'challenge-item';
            challengeElement.innerHTML = `
                <div class="challenge-info">
                    <h4>${challenge.name}</h4>
                    <p>₹${challenge.currentAmount.toFixed(2)} / ₹${challenge.targetAmount.toFixed(2)}</p>
                    <div class="challenge-progress">
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: ${Math.min(progress, 100)}%"></div>
                        </div>
                        <span>${progress.toFixed(1)}%</span>
                    </div>
                    <p class="challenge-participants">${challenge.participants} participants</p>
                </div>
                <div class="challenge-actions">
                    <button onclick="app.joinChallenge(${challenge.id})" class="btn btn-primary">Join Challenge</button>
                    <button onclick="app.updateChallengeProgress(${challenge.id})" class="btn btn-secondary">Update Progress</button>
                </div>
            `;
            
            challengesList.appendChild(challengeElement);
        });
    }

    joinChallenge(challengeId) {
        const challenge = this.challenges.find(c => c.id === challengeId);
        if (!challenge) return;
        
        challenge.participants++;
        this.saveData();
        this.renderChallenges();
        this.showNotification('Successfully joined the challenge!', 'success');
    }

    updateChallengeProgress(challengeId) {
        const challenge = this.challenges.find(c => c.id === challengeId);
        if (!challenge) return;
        
        const newAmount = prompt(`Enter current amount for "${challenge.name}":`, challenge.currentAmount);
        if (newAmount !== null) {
            challenge.currentAmount = parseFloat(newAmount) || 0;
            this.saveData();
            this.renderChallenges();
            this.showNotification('Challenge progress updated!', 'success');
        }
    }

    trackFeatureUsage(feature) {
        if (!this.usageMetrics.featureUsage[feature]) {
            this.usageMetrics.featureUsage[feature] = 0;
        }
        this.usageMetrics.featureUsage[feature]++;
        this.saveData();
    }

    // Revenue Analytics Methods
    generateRevenueReport() {
        const report = {
            totalRevenue: this.totalRevenue || 0,
            subscriptionRevenue: this.revenueStreams.subscriptions.total,
            affiliateRevenue: this.revenueStreams.affiliateRevenue.total,
            premiumContentRevenue: this.calculatePremiumContentRevenue(),
            marketplaceRevenue: this.calculateMarketplaceRevenue(),
            userMetrics: this.usageMetrics,
            topPerformingFeatures: this.getTopPerformingFeatures(),
            conversionRates: this.usageMetrics.conversionRates
        };
        
        return report;
    }

    calculateMarketplaceRevenue() {
        let totalRevenue = 0;
        
        // Product revenue
        this.marketplace.products.forEach(product => {
            totalRevenue += product.sales * product.price;
        });
        
        // Service revenue
        this.marketplace.services.forEach(service => {
            totalRevenue += service.bookings * service.price;
        });
        
        return totalRevenue;
    }

    getTopPerformingFeatures() {
        const features = Object.entries(this.usageMetrics.featureUsage);
        return features
            .sort(([,a], [,b]) => b - a)
            .slice(0, 5)
            .map(([feature, usage]) => ({ feature, usage }));
    }

    // Real-time Features Implementation
    initializeRealTimeFeatures() {
        // Setup WebSocket-like simulation for real-time updates
        this.setupRealTimeConnection();
        
        // Initialize market data simulation
        this.initializeMarketData();
        
        // Setup notification system
        this.setupNotificationSystem();
        
        // Initialize live user count simulation
        this.updateLiveUserCount();
        
        console.log('Real-time features initialized');
    }

    setupRealTimeConnection() {
        // Simulate real-time connection status
        this.realTimeData.serverStatus = 'connected';
        this.updateConnectionStatus();
        
        // Simulate connection monitoring
        setInterval(() => {
            this.monitorConnection();
        }, 30000); // Check every 30 seconds
    }

    initializeMarketData() {
        // Simulate real-time market data
        this.realTimeData.marketData = {
            stocks: {
                'AAPL': { price: 150.25, change: 2.5, volume: 45000000 },
                'GOOGL': { price: 2750.80, change: -1.2, volume: 25000000 },
                'MSFT': { price: 310.45, change: 1.8, volume: 35000000 }
            },
            crypto: {
                'BTC': { price: 45000, change: 3.2, volume: 28000000000 },
                'ETH': { price: 3200, change: -0.8, volume: 15000000000 }
            },
            forex: {
                'USD/INR': { rate: 82.5, change: 0.1 },
                'EUR/USD': { rate: 1.08, change: -0.02 }
            }
        };
    }

    startRealTimeUpdates() {
        // Start real-time data updates
        setInterval(() => {
            if (this.realTimeData.isLive) {
                this.updateRealTimeData();
                this.updateMarketData();
                this.checkForNotifications();
                this.updateAIInsights();
                this.updateGamificationProgress();
            }
        }, this.realTimeData.updateInterval);
        
        console.log('Real-time updates started');
    }

    updateRealTimeData() {
        this.realTimeData.lastUpdate = new Date();
        
        // Update live indicators
        this.updateLiveIndicators();
        
        // Update real-time metrics
        this.updateRealTimeMetrics();
        
        // Update charts if needed
        this.updateChartsIfNeeded();
        
        // Update AI predictions
        this.updateAIPredictions();
    }

    updateLiveIndicators() {
        const liveIndicator = document.querySelector('.live-indicator');
        if (liveIndicator) {
            const pulse = liveIndicator.querySelector('.pulse');
            if (pulse) {
                pulse.style.animation = 'pulse 2s infinite';
            }
        }
        
        // Update last update time
        const lastUpdateElement = document.getElementById('lastUpdateTime');
        if (lastUpdateElement) {
            lastUpdateElement.textContent = new Date().toLocaleTimeString();
        }
    }

    updateMarketData() {
        // Simulate market data updates
        Object.keys(this.realTimeData.marketData.stocks).forEach(symbol => {
            const stock = this.realTimeData.marketData.stocks[symbol];
            stock.price += (Math.random() - 0.5) * 2;
            stock.change = ((Math.random() - 0.5) * 4).toFixed(2);
        });
        
        // Update investment portfolio if user has investments
        if (this.investments.length > 0) {
            this.updateInvestmentPortfolio();
        }
    }

    setupNotificationSystem() {
        // Initialize notification queue
        this.realTimeData.notifications = [];
        
        // Setup notification display
        this.createNotificationContainer();
        
        // Add sample notifications
        this.addNotification('Welcome to WealthFlow Pro! Your real-time dashboard is now active.', 'info');
        this.addNotification('AI insights updated with latest spending patterns.', 'success');
    }

    createNotificationContainer() {
        // Create notification container if it doesn't exist
        if (!document.getElementById('notificationContainer')) {
            const container = document.createElement('div');
            container.id = 'notificationContainer';
            container.className = 'notification-container';
            document.body.appendChild(container);
        }
    }

    addNotification(message, type = 'info', duration = 5000) {
        const notification = {
            id: Date.now(),
            message,
            type,
            timestamp: new Date(),
            read: false
        };
        
        this.realTimeData.notifications.push(notification);
        this.displayNotification(notification);
        
        // Auto-remove after duration
        setTimeout(() => {
            this.removeNotification(notification.id);
        }, duration);
    }

    displayNotification(notification) {
        const container = document.getElementById('notificationContainer');
        if (!container) return;
        
        const notificationElement = document.createElement('div');
        notificationElement.className = `notification notification-${notification.type}`;
        notificationElement.id = `notification-${notification.id}`;
        
        notificationElement.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${this.getNotificationIcon(notification.type)}"></i>
                <span>${notification.message}</span>
            </div>
            <button class="notification-close" onclick="app.removeNotification(${notification.id})">
                <i class="fas fa-times"></i>
            </button>
        `;
        
        container.appendChild(notificationElement);
        
        // Animate in
        setTimeout(() => {
            notificationElement.classList.add('show');
        }, 100);
    }

    getNotificationIcon(type) {
        const icons = {
            success: 'check-circle',
            error: 'exclamation-circle',
            warning: 'exclamation-triangle',
            info: 'info-circle'
        };
        return icons[type] || 'info-circle';
    }

    removeNotification(id) {
        const element = document.getElementById(`notification-${id}`);
        if (element) {
            element.classList.remove('show');
            setTimeout(() => {
                element.remove();
            }, 300);
        }
        
        // Remove from array
        this.realTimeData.notifications = this.realTimeData.notifications.filter(n => n.id !== id);
    }

    checkForNotifications() {
        // Check for spending alerts
        const todaySpending = this.calculateTodaySpending();
        const monthlyBudget = this.budgets.monthly || 0;
        
        if (monthlyBudget > 0) {
            const budgetUsage = (todaySpending / monthlyBudget) * 100;
            
            if (budgetUsage > 90 && budgetUsage <= 100) {
                this.addNotification('⚠️ You\'re approaching your monthly budget limit!', 'warning');
            } else if (budgetUsage > 100) {
                this.addNotification('🚨 You\'ve exceeded your monthly budget!', 'error');
            }
        }
        
        // Check for investment opportunities
        if (this.investments.length > 0) {
            this.checkInvestmentAlerts();
        }
        
        // Check for goal milestones
        this.checkGoalMilestones();
    }

    calculateTodaySpending() {
        const today = new Date().toISOString().split('T')[0];
        return this.transactions
            .filter(t => t.type === 'expense' && t.date === today)
            .reduce((total, t) => total + t.amount, 0);
    }

    checkInvestmentAlerts() {
        // Simulate investment alerts
        const totalReturns = this.calculateTotalReturns();
        const investmentValue = this.calculateInvestmentValue();
        
        if (investmentValue > 0) {
            const returnRate = (totalReturns / (investmentValue - totalReturns)) * 100;
            
            if (returnRate > 10) {
                this.addNotification('📈 Great news! Your investments are performing well!', 'success');
            } else if (returnRate < -5) {
                this.addNotification('📉 Consider reviewing your investment strategy.', 'warning');
            }
        }
    }

    checkGoalMilestones() {
        this.goals.forEach(goal => {
            const progress = (goal.current / goal.target) * 100;
            
            if (progress >= 50 && progress < 75 && !goal.milestone50) {
                this.addNotification(`🎯 Halfway to your goal: ${goal.name}!`, 'success');
                goal.milestone50 = true;
            } else if (progress >= 75 && progress < 100 && !goal.milestone75) {
                this.addNotification(`🎯 Almost there! 75% to your goal: ${goal.name}`, 'success');
                goal.milestone75 = true;
            } else if (progress >= 100 && !goal.completed) {
                this.addNotification(`🎉 Congratulations! You've achieved your goal: ${goal.name}!`, 'success');
                goal.completed = true;
                this.addGamificationPoints(100);
            }
        });
    }

    updateLiveUserCount() {
        // Simulate live user count
        this.realTimeData.liveUsers = Math.floor(Math.random() * 1000) + 500;
        
        const liveUsersElement = document.getElementById('liveUsers');
        if (liveUsersElement) {
            liveUsersElement.textContent = this.realTimeData.liveUsers.toLocaleString();
        }
    }

    updateConnectionStatus() {
        const statusElement = document.getElementById('connectionStatus');
        if (statusElement) {
            statusElement.textContent = this.realTimeData.serverStatus;
            statusElement.className = `connection-status ${this.realTimeData.serverStatus}`;
        }
    }

    monitorConnection() {
        // Simulate connection monitoring
        const isConnected = Math.random() > 0.1; // 90% uptime
        
        if (isConnected && this.realTimeData.serverStatus !== 'connected') {
            this.realTimeData.serverStatus = 'connected';
            this.addNotification('✅ Connection restored', 'success');
        } else if (!isConnected && this.realTimeData.serverStatus === 'connected') {
            this.realTimeData.serverStatus = 'disconnected';
            this.addNotification('⚠️ Connection lost. Working offline...', 'warning');
        }
        
        this.updateConnectionStatus();
    }

    // AI & Predictive Features
    initializeAIPredictions() {
        this.generateSpendingForecast();
        this.generateBudgetRecommendations();
        this.generateInvestmentSuggestions();
        this.performRiskAnalysis();
        this.determineNextBestAction();
        
        console.log('AI predictions initialized');
    }

    generateSpendingForecast() {
        const recentTransactions = this.transactions
            .filter(t => t.type === 'expense')
            .slice(-30); // Last 30 days
        
        if (recentTransactions.length > 0) {
            const dailyAverage = recentTransactions.reduce((sum, t) => sum + t.amount, 0) / recentTransactions.length;
            const trend = this.calculateSpendingTrend(recentTransactions);
            
            this.aiPredictions.spendingForecast = {
                nextWeek: dailyAverage * 7 * (1 + trend),
                nextMonth: dailyAverage * 30 * (1 + trend),
                trend: trend > 0 ? 'increasing' : 'decreasing',
                confidence: Math.min(85, recentTransactions.length * 2)
            };
        }
    }

    calculateSpendingTrend(transactions) {
        if (transactions.length < 7) return 0;
        
        const recent = transactions.slice(-7);
        const previous = transactions.slice(-14, -7);
        
        const recentAvg = recent.reduce((sum, t) => sum + t.amount, 0) / recent.length;
        const previousAvg = previous.reduce((sum, t) => sum + t.amount, 0) / previous.length;
        
        return previousAvg > 0 ? (recentAvg - previousAvg) / previousAvg : 0;
    }

    generateBudgetRecommendations() {
        const currentSpending = this.calculateTotalExpenses();
        const currentBudget = this.budgets.monthly || 0;
        
        if (currentBudget > 0) {
            const usage = (currentSpending / currentBudget) * 100;
            
            this.aiPredictions.budgetRecommendations = {
                currentUsage: usage,
                recommendation: usage > 100 ? 'reduce' : usage > 80 ? 'monitor' : 'optimal',
                suggestedAdjustment: usage > 100 ? currentBudget * 0.1 : 0,
                categories: this.getCategoryRecommendations()
            };
        }
    }

    getCategoryRecommendations() {
        const categorySpending = {};
        this.transactions
            .filter(t => t.type === 'expense')
            .forEach(t => {
                categorySpending[t.category] = (categorySpending[t.category] || 0) + t.amount;
            });
        
        const total = Object.values(categorySpending).reduce((sum, amount) => sum + amount, 0);
        const recommendations = [];
        
        Object.entries(categorySpending).forEach(([category, amount]) => {
            const percentage = (amount / total) * 100;
            if (percentage > 30) {
                recommendations.push({
                    category,
                    percentage,
                    suggestion: 'Consider reducing spending in this category'
                });
            }
        });
        
        return recommendations;
    }

    generateInvestmentSuggestions() {
        if (this.investments.length === 0) {
            this.aiPredictions.investmentSuggestions = {
                message: 'Start investing to grow your wealth',
                suggestions: [
                    { type: 'stocks', recommendation: 'Consider index funds for diversification' },
                    { type: 'mutual_funds', recommendation: 'Start with SIP for regular investing' },
                    { type: 'emergency_fund', recommendation: 'Build 6 months of expenses first' }
                ]
            };
        } else {
            this.aiPredictions.investmentSuggestions = {
                message: 'Your portfolio looks good',
                suggestions: this.analyzePortfolioDiversification()
            };
        }
    }

    analyzePortfolioDiversification() {
        const totalValue = this.calculateInvestmentValue();
        const suggestions = [];
        
        if (totalValue > 0) {
            const stockPercentage = this.investments
                .filter(i => i.type === 'Stocks')
                .reduce((sum, i) => sum + i.value, 0) / totalValue * 100;
            
            if (stockPercentage > 70) {
                suggestions.push({
                    type: 'diversification',
                    recommendation: 'Consider adding bonds for stability'
                });
            }
            
            if (this.investments.length < 3) {
                suggestions.push({
                    type: 'diversification',
                    recommendation: 'Add more investment types for better diversification'
                });
            }
        }
        
        return suggestions;
    }

    performRiskAnalysis() {
        const riskFactors = {
            emergencyFund: this.analyzeEmergencyFund(),
            debtRatio: this.calculateDebtRatio(),
            investmentDiversification: this.analyzeInvestmentDiversification(),
            spendingStability: this.analyzeSpendingStability()
        };
        
        const overallRisk = this.calculateOverallRisk(riskFactors);
        
        this.aiPredictions.riskAnalysis = {
            overallRisk,
            riskFactors,
            recommendations: this.generateRiskRecommendations(riskFactors)
        };
    }

    analyzeSpendingStability() {
        const recentTransactions = this.transactions
            .filter(t => t.type === 'expense')
            .slice(-30);
        
        if (recentTransactions.length < 7) return 'low';
        
        const amounts = recentTransactions.map(t => t.amount);
        const mean = amounts.reduce((sum, amount) => sum + amount, 0) / amounts.length;
        const variance = amounts.reduce((sum, amount) => sum + Math.pow(amount - mean, 2), 0) / amounts.length;
        const standardDeviation = Math.sqrt(variance);
        const coefficientOfVariation = standardDeviation / mean;
        
        return coefficientOfVariation > 0.5 ? 'high' : coefficientOfVariation > 0.3 ? 'medium' : 'low';
    }

    calculateOverallRisk(riskFactors) {
        const riskScores = {
            emergencyFund: riskFactors.emergencyFund === 'adequate' ? 1 : 3,
            debtRatio: riskFactors.debtRatio < 0.3 ? 1 : riskFactors.debtRatio < 0.5 ? 2 : 3,
            investmentDiversification: riskFactors.investmentDiversification === 'good' ? 1 : 2,
            spendingStability: riskFactors.spendingStability === 'low' ? 1 : riskFactors.spendingStability === 'medium' ? 2 : 3
        };
        
        const averageRisk = Object.values(riskScores).reduce((sum, score) => sum + score, 0) / Object.keys(riskScores).length;
        
        return averageRisk <= 1.5 ? 'low' : averageRisk <= 2.5 ? 'medium' : 'high';
    }

    generateRiskRecommendations(riskFactors) {
        const recommendations = [];
        
        if (riskFactors.emergencyFund !== 'adequate') {
            recommendations.push('Build an emergency fund covering 6 months of expenses');
        }
        
        if (riskFactors.debtRatio > 0.5) {
            recommendations.push('Focus on reducing debt before increasing investments');
        }
        
        if (riskFactors.investmentDiversification !== 'good') {
            recommendations.push('Diversify your investment portfolio');
        }
        
        if (riskFactors.spendingStability === 'high') {
            recommendations.push('Work on stabilizing your spending patterns');
        }
        
        return recommendations;
    }

    determineNextBestAction() {
        const actions = [];
        
        // Check for immediate actions
        if (this.calculateTotalBalance() < 0) {
            actions.push({ priority: 'high', action: 'Reduce expenses immediately', reason: 'Negative balance detected' });
        }
        
        if (this.budgets.monthly && this.calculateTotalExpenses() > this.budgets.monthly * 0.9) {
            actions.push({ priority: 'medium', action: 'Review spending in high-cost categories', reason: 'Approaching budget limit' });
        }
        
        if (this.goals.length > 0 && !this.goals.some(g => g.completed)) {
            const closestGoal = this.goals.reduce((closest, goal) => {
                const progress = (goal.current / goal.target) * 100;
                return progress > (closest.current / closest.target) * 100 ? goal : closest;
            });
            actions.push({ priority: 'medium', action: `Focus on goal: ${closestGoal.name}`, reason: 'Closest to completion' });
        }
        
        this.aiPredictions.nextBestAction = actions.length > 0 ? actions[0] : null;
    }

    updateAIPredictions() {
        // Update predictions every hour
        const now = new Date();
        const lastUpdate = this.cache.lastComputed.aiPredictions || 0;
        
        if (now - lastUpdate > 3600000) { // 1 hour
            this.generateSpendingForecast();
            this.generateBudgetRecommendations();
            this.generateInvestmentSuggestions();
            this.performRiskAnalysis();
            this.determineNextBestAction();
            
            this.cache.lastComputed.aiPredictions = now.getTime();
        }
    }

    // Gamification Features
    initializeGamification() {
        this.loadGamificationData();
        this.updateGamificationDisplay();
        this.checkForAchievements();
        
        console.log('Gamification initialized');
    }

    loadGamificationData() {
        const saved = localStorage.getItem('wealthflow_gamification');
        if (saved) {
            const data = JSON.parse(saved);
            this.gamification = { ...this.gamification, ...data };
        }
    }

    saveGamificationData() {
        localStorage.setItem('wealthflow_gamification', JSON.stringify(this.gamification));
    }

    addGamificationPoints(points, reason = '') {
        this.gamification.points += points;
        
        // Level up logic
        const newLevel = Math.floor(this.gamification.points / 100) + 1;
        if (newLevel > this.gamification.level) {
            this.gamification.level = newLevel;
            this.addNotification(`🎉 Level Up! You're now level ${newLevel}!`, 'success');
        }
        
        this.saveGamificationData();
        this.updateGamificationDisplay();
        
        if (reason) {
            this.addNotification(`+${points} points: ${reason}`, 'info', 3000);
        }
    }

    updateGamificationDisplay() {
        const pointsElement = document.getElementById('gamificationPoints');
        const levelElement = document.getElementById('gamificationLevel');
        
        if (pointsElement) {
            pointsElement.textContent = this.gamification.points.toLocaleString();
        }
        
        if (levelElement) {
            levelElement.textContent = `Level ${this.gamification.level}`;
        }
    }

    checkForAchievements() {
        const achievements = [
            {
                id: 'first_transaction',
                name: 'First Step',
                description: 'Add your first transaction',
                condition: () => this.transactions.length >= 1,
                points: 10
            },
            {
                id: 'budget_master',
                name: 'Budget Master',
                description: 'Set and stick to a budget for 30 days',
                condition: () => this.budgets.monthly > 0 && this.calculateTotalExpenses() <= this.budgets.monthly,
                points: 50
            },
            {
                id: 'goal_achiever',
                name: 'Goal Achiever',
                description: 'Complete your first financial goal',
                condition: () => this.goals.some(g => g.completed),
                points: 100
            },
            {
                id: 'investor',
                name: 'Investor',
                description: 'Make your first investment',
                condition: () => this.investments.length >= 1,
                points: 75
            },
            {
                id: 'streak_7',
                name: 'Week Warrior',
                description: 'Use the app for 7 consecutive days',
                condition: () => this.gamification.streaks.daily >= 7,
                points: 25
            }
        ];
        
        achievements.forEach(achievement => {
            if (!this.gamification.achievements.includes(achievement.id) && achievement.condition()) {
                this.gamification.achievements.push(achievement.id);
                this.addGamificationPoints(achievement.points, achievement.name);
                this.addNotification(`🏆 Achievement Unlocked: ${achievement.name}`, 'success');
            }
        });
    }

    updateGamificationProgress() {
        // Update daily streak
        const today = new Date().toDateString();
        const lastLogin = localStorage.getItem('last_login_date');
        
        if (lastLogin !== today) {
            if (lastLogin === new Date(Date.now() - 86400000).toDateString()) {
                this.gamification.streaks.daily++;
            } else {
                this.gamification.streaks.daily = 1;
            }
            
            localStorage.setItem('last_login_date', today);
            this.saveGamificationData();
        }
        
        // Check for achievements
        this.checkForAchievements();
    }

    // Social Features
    initializeSocialFeatures() {
        this.loadSocialData();
        this.updateSocialDisplay();
        
        console.log('Social features initialized');
    }

    loadSocialData() {
        const saved = localStorage.getItem('wealthflow_social');
        if (saved) {
            const data = JSON.parse(saved);
            this.socialFeatures = { ...this.socialFeatures, ...data };
        }
    }

    saveSocialData() {
        localStorage.setItem('wealthflow_social', JSON.stringify(this.socialFeatures));
    }

    updateSocialDisplay() {
        // Update social features display
        const friendsCount = document.getElementById('friendsCount');
        const groupCount = document.getElementById('groupCount');
        
        if (friendsCount) {
            friendsCount.textContent = this.socialFeatures.friends.length;
        }
        
        if (groupCount) {
            groupCount.textContent = this.socialFeatures.financialGroups.length;
        }
    }

    // Performance Optimizations
    setupPerformanceOptimizations() {
        // Setup caching for expensive calculations
        this.setupCalculationCache();
        
        // Setup chart optimization
        this.setupChartOptimization();
        
        // Setup lazy loading for large datasets
        this.setupLazyLoading();
        
        console.log('Performance optimizations initialized');
    }

    setupCalculationCache() {
        // Cache expensive calculations
        this.cache.calculations = {
            totalBalance: null,
            totalIncome: null,
            totalExpenses: null,
            investmentValue: null,
            financialScore: null
        };
    }

    setupChartOptimization() {
        // Optimize chart rendering
        this.cache.charts = {
            lastUpdate: {},
            data: {}
        };
    }

    setupLazyLoading() {
        // Implement lazy loading for large transaction lists
        this.transactionPageSize = 20;
        this.currentTransactionPage = 0;
    }

    updateChartsIfNeeded() {
        // Only update charts if data has changed significantly
        const now = Date.now();
        const lastUpdate = this.cache.charts.lastUpdate;
        
        Object.keys(this.charts).forEach(chartType => {
            if (!lastUpdate[chartType] || now - lastUpdate[chartType] > 60000) { // 1 minute
                this.updateChart(chartType);
                this.cache.charts.lastUpdate[chartType] = now;
            }
        });
    }

    updateChart(chartType) {
        switch (chartType) {
            case 'category':
                this.updateCategoryChart();
                break;
            case 'monthly':
                this.updateMonthlyChart();
                break;
            case 'cashFlow':
                this.updateCashFlowChart();
                break;
        }
    }

    updateAIInsights() {
        // Update AI insights periodically
        const now = Date.now();
        const lastUpdate = this.cache.lastComputed?.aiInsights || 0;
        
        if (now - lastUpdate > 300000) { // 5 minutes
            this.generateAIInsights();
            this.cache.lastComputed = this.cache.lastComputed || {};
            this.cache.lastComputed.aiInsights = now;
        }
    }

    // Enhanced Real-time Features
    updateRealTimeMetrics() {
        const today = new Date().toISOString().split('T')[0];
        const todaySpending = this.transactions
            .filter(t => t.type === 'expense' && t.date === today)
            .reduce((total, t) => total + t.amount, 0);
        
        const weekStart = new Date();
        weekStart.setDate(weekStart.getDate() - weekStart.getDay());
        const weekSpending = this.transactions
            .filter(t => t.type === 'expense' && new Date(t.date) >= weekStart)
            .reduce((total, t) => total + t.amount, 0);
        
        const monthStart = new Date();
        monthStart.setDate(1);
        const monthSpending = this.transactions
            .filter(t => t.type === 'expense' && new Date(t.date) >= monthStart)
            .reduce((total, t) => total + t.amount, 0);
        
        // Update basic metrics with real-time changes
        const todayElement = document.getElementById('todaySpending');
        const weekElement = document.getElementById('weekSpending');
        const monthElement = document.getElementById('monthSpending');
        
        if (todayElement) {
            const currentValue = parseFloat(todayElement.textContent.replace('₹', ''));
            const change = todaySpending - currentValue;
            todayElement.textContent = `₹${todaySpending.toFixed(2)}`;
            
            const changeElement = document.getElementById('todayChange');
            if (changeElement && change !== 0) {
                changeElement.textContent = `${change > 0 ? '+' : ''}₹${change.toFixed(2)}`;
                changeElement.className = `metric-change ${change > 0 ? 'negative' : 'positive'}`;
            }
        }
        
        if (weekElement) weekElement.textContent = `₹${weekSpending.toFixed(2)}`;
        if (monthElement) monthElement.textContent = `₹${monthSpending.toFixed(2)}`;

        // Update budget status with real-time alerts
        const budgetStatusElement = document.getElementById('budgetStatusLive');
        const budgetProgressElement = document.getElementById('budgetProgressLive');
        if (budgetStatusElement && budgetProgressElement) {
            const monthlyBudget = this.budgets.monthly || 0;
            if (monthlyBudget > 0) {
                const budgetUsage = (monthSpending / monthlyBudget) * 100;
                budgetStatusElement.textContent = budgetUsage > 100 ? 'Over Budget' : 'On Track';
                budgetProgressElement.textContent = `${budgetUsage.toFixed(1)}%`;
                budgetProgressElement.className = budgetUsage > 90 ? 'metric-change negative' : 'metric-change positive';
                
                // Real-time budget alerts
                if (budgetUsage > 95 && budgetUsage <= 100) {
                    this.addNotification('⚠️ Budget alert: You\'re very close to your monthly limit!', 'warning');
                }
            } else {
                budgetStatusElement.textContent = 'No Budget Set';
                budgetProgressElement.textContent = '0%';
            }
        }

        // Update investment returns with real-time market data
        const investmentReturnsElement = document.getElementById('investmentReturns');
        const investmentReturnsChangeElement = document.getElementById('investmentReturnsChange');
        if (investmentReturnsElement && investmentReturnsChangeElement) {
            const totalReturns = this.calculateTotalReturns();
            const previousReturns = parseFloat(investmentReturnsElement.textContent.replace('₹', '')) || 0;
            const returnsChange = totalReturns - previousReturns;
            
            investmentReturnsElement.textContent = `₹${totalReturns.toFixed(2)}`;
            
            if (investmentReturnsChangeElement && returnsChange !== 0) {
                const investmentValue = this.calculateInvestmentValue();
                if (investmentValue > 0) {
                    const returnRate = (totalReturns / (investmentValue - totalReturns)) * 100;
                    investmentReturnsChangeElement.textContent = `${returnRate >= 0 ? '+' : ''}${returnRate.toFixed(1)}%`;
                    investmentReturnsChangeElement.className = returnRate >= 0 ? 'metric-change positive' : 'metric-change negative';
                }
            }
        }

        // Update spending velocity with real-time calculation
        const spendingVelocity = this.calculateSpendingVelocity();
        const velocityElement = document.getElementById('spendingVelocity');
        if (velocityElement) {
            velocityElement.textContent = `₹${spendingVelocity.toFixed(2)}/day`;
        }

        // Update financial score with real-time changes
        const financialScoreElement = document.getElementById('financialScore');
        const scoreChangeElement = document.getElementById('scoreChange');
        if (financialScoreElement && scoreChangeElement) {
            const currentScore = this.financialScore;
            const previousScore = parseInt(financialScoreElement.textContent) || 750;
            const scoreChange = currentScore - previousScore;
            
            financialScoreElement.textContent = currentScore;
            
            if (scoreChange !== 0) {
                scoreChangeElement.textContent = `${scoreChange > 0 ? '+' : ''}${scoreChange} pts`;
                scoreChangeElement.className = `metric-change ${scoreChange > 0 ? 'positive' : 'negative'}`;
            }
        }
    }

    updateMarketDataDisplay() {
        // Update stocks
        const stockContainer = document.getElementById('stockMarketData');
        if (stockContainer) {
            stockContainer.innerHTML = Object.entries(this.realTimeData.marketData.stocks)
                .map(([symbol, data]) => `
                    <div class="market-item">
                        <span class="market-item-symbol">${symbol}</span>
                        <span class="market-item-price">₹${data.price.toFixed(2)}</span>
                        <span class="market-item-change ${parseFloat(data.change) >= 0 ? 'positive' : 'negative'}">
                            ${parseFloat(data.change) >= 0 ? '+' : ''}${data.change}%
                        </span>
                    </div>
                `).join('');
        }
        
        // Update crypto
        const cryptoContainer = document.getElementById('cryptoMarketData');
        if (cryptoContainer) {
            cryptoContainer.innerHTML = Object.entries(this.realTimeData.marketData.crypto)
                .map(([symbol, data]) => `
                    <div class="market-item">
                        <span class="market-item-symbol">${symbol}</span>
                        <span class="market-item-price">₹${data.price.toLocaleString()}</span>
                        <span class="market-item-change ${parseFloat(data.change) >= 0 ? 'positive' : 'negative'}">
                            ${parseFloat(data.change) >= 0 ? '+' : ''}${data.change}%
                        </span>
                    </div>
                `).join('');
        }
        
        // Update forex
        const forexContainer = document.getElementById('forexMarketData');
        if (forexContainer) {
            forexContainer.innerHTML = Object.entries(this.realTimeData.marketData.forex)
                .map(([pair, data]) => `
                    <div class="market-item">
                        <span class="market-item-symbol">${pair}</span>
                        <span class="market-item-price">${data.rate.toFixed(4)}</span>
                        <span class="market-item-change ${parseFloat(data.change) >= 0 ? 'positive' : 'negative'}">
                            ${parseFloat(data.change) >= 0 ? '+' : ''}${data.change}%
                        </span>
                    </div>
                `).join('');
        }
    }

    // Enhanced Real-time Features
    initializeRealTimeFeatures() {
        this.setupWebSocketConnection();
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
    setupWebSocketConnection() {
        try {
            // Simulate WebSocket connection for demo
            this.realTimeData.websocket = {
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
                    this.realTimeData.connectionStatus = 'disconnected';
                    this.updateConnectionStatus();
                }
            };
            
            this.realTimeData.connectionStatus = 'connected';
            this.updateConnectionStatus();
            
            // Simulate real-time data updates
            setInterval(() => {
                this.simulateRealTimeUpdates();
            }, 3000);
            
        } catch (error) {
            console.error('WebSocket connection failed:', error);
            this.realTimeData.connectionStatus = 'failed';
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
                        this.showNotification('Push notifications enabled!', 'success');
                        enableBtn.textContent = 'Notifications Enabled';
                        enableBtn.disabled = true;
                    }
                });
            });
        }
    }

    setupNotificationListeners() {
        // Monitor spending alerts
        this.transactions.forEach(transaction => {
            if (transaction.type === 'expense' && transaction.amount > 5000) {
                this.sendPushNotification('High Spending Alert', `You spent ₹${transaction.amount} on ${transaction.description}`);
            }
        });
        
        // Budget warnings
        const monthlyBudget = this.budgets.monthly || 0;
        const currentExpenses = this.calculateTotalExpenses();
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
        this.collaboration.sharedAccounts = [
            {
                id: 1,
                name: 'Family Account',
                members: ['user1', 'user2', 'user3'],
                permissions: {
                    user1: 'admin',
                    user2: 'editor',
                    user3: 'viewer'
                }
            }
        ];
        
        this.collaboration.familyMembers = [
            { id: 'user1', name: 'You', role: 'admin', status: 'online' },
            { id: 'user2', name: 'Spouse', role: 'editor', status: 'online' },
            { id: 'user3', name: 'Child', role: 'viewer', status: 'away' }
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
                    ${this.collaboration.familyMembers.map(member => `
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
        this.gamification.points = this.calculateGamificationPoints();
        this.gamification.level = this.calculateLevel();
        this.gamification.achievements = this.checkAchievements();
        this.gamification.streaks = this.calculateStreaks();
        
        this.renderGamification();
    }

    calculateGamificationPoints() {
        let points = 0;
        
        // Points for transactions
        points += this.transactions.length * 10;
        
        // Points for savings
        const savingsRate = this.calculateSavingsRate();
        points += savingsRate * 50;
        
        // Points for goals achieved
        points += this.goals.filter(g => g.currentAmount >= g.targetAmount).length * 200;
        
        // Points for consistent tracking
        const daysTracked = this.calculateDaysTracked();
        points += daysTracked * 5;
        
        return points;
    }

    calculateDaysTracked() {
        const uniqueDates = new Set(this.transactions.map(t => t.date));
        return uniqueDates.size;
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
        this.aiPredictions.spendingForecast = this.generateSpendingForecast();
        this.aiPredictions.budgetRecommendations = this.generateBudgetRecommendations();
        this.aiPredictions.investmentSuggestions = this.generateInvestmentSuggestions();
        this.aiPredictions.riskAnalysis = this.analyzeRiskProfile();
        this.aiPredictions.personalizedInsights = this.generatePersonalizedInsights();
        
        this.renderAIPredictions();
    }

    generateSpendingForecast() {
        const historicalData = this.transactions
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
        const currentMonth = this.calculateTotalExpenses();
        const lastMonth = this.transactions
            .filter(t => t.type === 'expense' && new Date(t.date).getMonth() === new Date().getMonth() - 1)
            .reduce((sum, t) => sum + t.amount, 0);
        
        if (lastMonth === 0) return 0;
        return (currentMonth - lastMonth) / lastMonth;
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
        this.realTimeData.liveUsers = Math.floor(Math.random() * 1000) + 500;
        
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
        this.showNotification('Back online! Syncing data...', 'success');
        this.realTimeData.connectionStatus = 'connected';
        this.updateConnectionStatus();
    }

    enableOfflineMode() {
        this.realTimeData.connectionStatus = 'offline';
        this.updateConnectionStatus();
        this.showNotification('You are now in offline mode. Changes will be synced when you reconnect.', 'warning');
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
        this.showNotification('Session expired. Please log in again.', 'warning');
    }

    // Handle real-time updates
    handleRealTimeUpdate(data) {
        // Process real-time updates from server
        console.log('Real-time update received:', data);
        
        // Update relevant parts of the app
        if (data.type === 'transaction') {
            this.transactions.push(data.transaction);
            this.renderTransactions();
            this.updateDashboard();
        } else if (data.type === 'market') {
            this.updateMarketData(data.marketData);
        }
    }

    handleCollaborationUpdate(data) {
        // Handle collaboration updates
        console.log('Collaboration update:', data);
        
        if (data.type === 'member_joined') {
            this.collaboration.familyMembers.push(data.member);
            this.renderCollaborationFeatures();
        } else if (data.type === 'activity') {
            // Add to activity feed
            this.addActivityToFeed(data.activity);
        }
    }

    handleSyncUpdate(data) {
        // Handle sync updates
        this.realTimeData.syncStatus = data.status;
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
        if (this.investments && this.investments.length > 0) {
            this.investments.forEach(investment => {
                // Simulate market price changes
                const marketChange = (Math.random() - 0.5) * 0.1; // ±5% change
                investment.currentValue = investment.initialValue * (1 + marketChange);
                investment.returns = ((investment.currentValue - investment.initialValue) / investment.initialValue) * 100;
            });
            
            // Update investment display
            this.updateInvestmentPortfolio();
        }
    }
}

// Initialize the app
let app;

// Wait for DOM to be fully loaded before initializing
document.addEventListener('DOMContentLoaded', function() {
    try {
        console.log('DOM loaded, initializing WealthFlow Pro...');
        app = new WealthFlowPro();
        
        // Initialize the app after DOM is loaded
        if (app && typeof app.init === 'function') {
            app.init();
        }
        
        // Make app globally accessible for debugging
        window.app = app;
        
        console.log('WealthFlow Pro app initialized and ready!');
    } catch (error) {
        console.error('Failed to initialize WealthFlow Pro:', error);
        // Show user-friendly error message
        const errorDiv = document.createElement('div');
        errorDiv.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: #ff4444;
            color: white;
            padding: 20px;
            border-radius: 8px;
            z-index: 10000;
            text-align: center;
            max-width: 400px;
        `;
        errorDiv.innerHTML = `
            <h3>App Initialization Error</h3>
            <p>Failed to load WealthFlow Pro. Please refresh the page.</p>
            <button onclick="location.reload()" style="
                background: white;
                color: #ff4444;
                border: none;
                padding: 10px 20px;
                border-radius: 4px;
                cursor: pointer;
                margin-top: 10px;
            ">Refresh Page</button>
        `;
        document.body.appendChild(errorDiv);
    }
});

 