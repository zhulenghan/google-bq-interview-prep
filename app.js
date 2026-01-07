// BQ Interview Prep - 主应用脚本

document.addEventListener('DOMContentLoaded', function() {
    initApp();
});

function initApp() {
    renderNavigation();
    renderQuestions();
    initEventListeners();
}

// 渲染侧边栏导航
function renderNavigation() {
    const categories = window.BQ_QUESTIONS.categories;
    const questions = window.BQ_QUESTIONS.questions;

    categories.forEach(cat => {
        const navContainer = document.getElementById(`nav-${cat.id}`);
        if (!navContainer) return;

        const catQuestions = questions.filter(q => q.category === cat.id);
        catQuestions.forEach((q, index) => {
            const navItem = document.createElement('div');
            navItem.className = 'nav-item';
            navItem.dataset.questionId = q.id;
            navItem.textContent = `Q${index + 1}: ${q.question.substring(0, 30)}...`;
            navItem.addEventListener('click', () => scrollToQuestion(q.id));
            navContainer.appendChild(navItem);
        });
    });
}

// 渲染所有问题卡片
function renderQuestions() {
    const container = document.getElementById('questions-container');
    const questions = window.BQ_QUESTIONS.questions;
    const answers = window.BQ_ANSWERS;

    let currentCategory = '';
    let categoryIndex = 0;

    questions.forEach((q, index) => {
        // 添加分类标题
        if (q.category !== currentCategory) {
            currentCategory = q.category;
            categoryIndex = 0;
            const categoryTitle = document.createElement('h2');
            categoryTitle.className = 'category-title';
            categoryTitle.id = `category-${q.category}`;
            const catInfo = window.BQ_QUESTIONS.categories.find(c => c.id === q.category);
            categoryTitle.innerHTML = `<span style="color: var(--primary-color);">${catInfo.name}</span> <span style="color: var(--text-secondary); font-size: 14px; font-weight: normal;">(${catInfo.count} questions)</span>`;
            categoryTitle.style.cssText = 'margin: 32px 0 16px; font-size: 20px; padding-bottom: 8px; border-bottom: 2px solid var(--border-color);';
            container.appendChild(categoryTitle);
        }

        categoryIndex++;
        const answer = answers[q.id] || { situation: '', task: '', action: '', result: '', scoringPoints: [], replaceGuide: '', tips: '' };

        const card = document.createElement('div');
        card.className = 'question-card';
        card.dataset.questionId = q.id;
        card.dataset.category = q.category;

        // 检查是否有 Part 2（follow-up question）
        const hasPart2 = answer.part2_situation || answer.part2_action;

        card.innerHTML = `
            <div class="question-header">
                <span class="question-number">${categoryIndex}</span>
                <span class="question-text">${q.question}</span>
                <span class="question-category">${q.category}</span>
                <span class="expand-icon">▼</span>
            </div>
            <div class="answer-content">
                ${renderStarSection('situation', 'S', 'Situation 情境', answer.situation)}
                ${renderStarSection('task', 'T', 'Task 任务', answer.task)}
                ${renderStarSection('action', 'A', 'Action 行动', answer.action)}
                ${renderStarSection('result', 'R', 'Result 结果', answer.result)}
                ${hasPart2 ? renderPart2(answer) : ''}
                ${renderScoringPoints(answer.scoringPoints)}
                ${renderReplaceGuide(answer.replaceGuide)}
                ${renderTips(answer.tips)}
            </div>
        `;

        container.appendChild(card);
    });
}

// 渲染 Part 2（Follow-up问题）
function renderPart2(answer) {
    return `
        ${answer.part2_situation ? renderStarSection('situation', 'S', 'Situation 情境', answer.part2_situation) : ''}
        ${answer.part2_task ? renderStarSection('task', 'T', 'Task 任务', answer.part2_task) : ''}
        ${answer.part2_action ? renderStarSection('action', 'A', 'Action 行动', answer.part2_action) : ''}
        ${answer.part2_result ? renderStarSection('result', 'R', 'Result 结果', answer.part2_result) : ''}
    `;
}

// 渲染 STAR 单个部分
function renderStarSection(type, letter, label, content) {
    if (!content) {
        return `
            <div class="star-section ${type}">
                <div class="star-header">
                    <span class="tag tag-${letter.toLowerCase()}">${letter}</span>
                    <span class="star-label">${label}</span>
                </div>
                <div class="star-body">
                    <p style="color: var(--text-secondary); font-style: italic;">答案加载中...</p>
                </div>
            </div>
        `;
    }
    return `
        <div class="star-section ${type}">
            <div class="star-header">
                <span class="tag tag-${letter.toLowerCase()}">${letter}</span>
                <span class="star-label">${label}</span>
            </div>
            <div class="star-body">${content}</div>
        </div>
    `;
}

// 渲染采分点
function renderScoringPoints(points) {
    if (!points || points.length === 0) return '';
    return `
        <div class="scoring-box">
            <div class="scoring-box-title">采分点 Key Scoring Points</div>
            <ul>
                ${points.map(p => `<li>${p}</li>`).join('')}
            </ul>
        </div>
    `;
}

// 渲染替换指南
function renderReplaceGuide(guide) {
    if (!guide) return '';
    return `
        <div class="replace-guide">
            <div class="replace-guide-title">如何替换成你的故事</div>
            ${guide}
        </div>
    `;
}

// 渲染提示
function renderTips(tips) {
    if (!tips) return '';
    return `
        <div class="tips-box">
            <div class="tips-box-title">面试技巧</div>
            ${tips}
        </div>
    `;
}

// 初始化事件监听
function initEventListeners() {
    // 问题卡片展开/折叠
    document.querySelectorAll('.question-header').forEach(header => {
        header.addEventListener('click', function() {
            const card = this.parentElement;
            card.classList.toggle('expanded');
        });
    });

    // 导航分类展开/折叠
    document.querySelectorAll('.nav-category-title').forEach(title => {
        title.addEventListener('click', function() {
            const category = this.parentElement;
            category.classList.toggle('active');
        });
    });

    // 搜索功能
    const searchInput = document.getElementById('search-input');
    searchInput.addEventListener('input', function() {
        const query = this.value.toLowerCase();
        filterQuestions(query, getCurrentFilter());
    });

    // 分类筛选
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            const filter = this.dataset.filter;
            filterQuestions(searchInput.value.toLowerCase(), filter);
        });
    });

    // 默认展开第一个导航分类
    const firstCategory = document.querySelector('.nav-category');
    if (firstCategory) {
        firstCategory.classList.add('active');
    }
}

// 获取当前筛选器
function getCurrentFilter() {
    const activeBtn = document.querySelector('.filter-btn.active');
    return activeBtn ? activeBtn.dataset.filter : 'all';
}

// 筛选问题
function filterQuestions(query, category) {
    const cards = document.querySelectorAll('.question-card');
    const categoryTitles = document.querySelectorAll('.category-title');

    cards.forEach(card => {
        const questionText = card.querySelector('.question-text').textContent.toLowerCase();
        const cardCategory = card.dataset.category;

        const matchesQuery = query === '' || questionText.includes(query);
        const matchesCategory = category === 'all' || cardCategory === category;

        if (matchesQuery && matchesCategory) {
            card.classList.remove('hidden');
        } else {
            card.classList.add('hidden');
        }
    });

    // 隐藏空的分类标题
    categoryTitles.forEach(title => {
        const categoryId = title.id.replace('category-', '');
        const visibleCards = document.querySelectorAll(`.question-card[data-category="${categoryId}"]:not(.hidden)`);
        title.style.display = visibleCards.length > 0 ? 'block' : 'none';
    });
}

// 滚动到指定问题
function scrollToQuestion(questionId) {
    const card = document.querySelector(`.question-card[data-question-id="${questionId}"]`);
    if (card) {
        card.scrollIntoView({ behavior: 'smooth', block: 'start' });
        card.classList.add('expanded');

        // 高亮导航项
        document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
        document.querySelector(`.nav-item[data-question-id="${questionId}"]`)?.classList.add('active');
    }
}
