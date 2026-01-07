window.BQ_ANSWERS['ambiguity-04'] = {
    situation: `
        <p>During my <span class="replaceable">[summer internship]</span>, I was <span class="replaceable">[3 days away from demo day]</span> for a feature I'd been building for <span class="replaceable">[6 weeks]</span>—a <span class="replaceable">[user analytics dashboard]</span>. On Monday morning, the PM informed me that the executive stakeholder wanted to pivot the dashboard to focus on <span class="replaceable">[revenue metrics instead of user engagement metrics]</span>—completely different data sources, calculations, and visualizations.</p>
    `,
    task: `
        <p>I needed to <span class="scoring-point">rapidly adapt to the changed requirements</span> while salvaging as much existing work as possible, and still deliver a polished demo.</p>
    `,
    action: `
        <p><span class="scoring-point">I executed a rapid pivoting strategy:</span></p>
        <ul>
            <li><span class="scoring-point">Immediate Assessment</span> (Monday morning):
                <ul>
                    <li>Took 1 hour to understand the new requirements deeply</li>
                    <li>Asked clarifying questions: "What are the must-have metrics? What's negotiable?"</li>
                    <li>Mapped what could be reused (UI components, infrastructure) vs. rebuilt (data layer, calculations)</li>
                </ul>
            </li>
            <li><span class="scoring-point">Honest Communication</span>:
                <ul>
                    <li>Told PM directly: "I can deliver 70% of this in 3 days, or 100% in 5 days"</li>
                    <li>Proposed which features to prioritize for demo</li>
                    <li>Didn't pretend everything was fine when it wasn't</li>
                </ul>
            </li>
            <li><span class="scoring-point">Maximize Reuse</span>:
                <ul>
                    <li>Kept the <span class="replaceable">[React component library and chart components]</span></li>
                    <li>Refactored the data fetching layer to be more generic</li>
                    <li>Reused <span class="replaceable">[~60%]</span> of existing UI code</li>
                </ul>
            </li>
            <li><span class="scoring-point">Focused Execution</span>:
                <ul>
                    <li>Blocked all meetings except standup</li>
                    <li>Worked focused <span class="replaceable">[12-hour days]</span> (sustainable short-term sprint)</li>
                    <li>Daily check-ins with PM to catch issues early</li>
                </ul>
            </li>
            <li><span class="scoring-point">Quality Tradeoffs</span>:
                <ul>
                    <li>Prioritized demo-critical paths, deferred edge cases</li>
                    <li>Used mock data for non-critical sections</li>
                    <li>Documented what was incomplete for post-demo iteration</li>
                </ul>
            </li>
        </ul>
    `,
    result: `
        <ul>
            <li>Delivered a working revenue dashboard for demo day</li>
            <li>Demo was successful—executive was <span class="scoring-point">impressed with the rapid turnaround</span></li>
            <li>Completed remaining features in the <span class="replaceable">[following week]</span></li>
            <li>Manager praised my <span class="scoring-point">"adaptability and professional communication"</span></li>
            <li>The component refactoring I did made future pivots easier for the team</li>
        </ul>
        <p><span class="scoring-point">Key learning</span>: Last-minute changes are frustrating, but they're also opportunities to demonstrate resilience. The key is honest communication about tradeoffs, not heroic promises you can't keep.</p>
    `,
    scoringPoints: [
        'Shows ADAPTABILITY—didn\'t resist change, embraced it',
        'Demonstrates HONEST COMMUNICATION—gave realistic assessment',
        'Exhibits RAPID ASSESSMENT—quickly understood new scope',
        'Shows RESOURCEFULNESS—maximized reuse of existing work',
        'Demonstrates PRIORITIZATION—focused on demo-critical items',
        'Exhibits PROFESSIONALISM—managed expectations clearly',
        'Shows RESILIENCE—delivered under pressure without burnout'
    ],
    replaceGuide: `
        <p><strong>常见的最后时刻变更场景：</strong></p>
        <ul>
            <li>需求变更在deadline前</li>
            <li>技术方案需要推翻重做</li>
            <li>外部依赖突然不可用</li>
            <li>stakeholder优先级变化</li>
            <li>demo前发现重大bug</li>
        </ul>
        <p><strong>替换关键点：</strong></p>
        <ul>
            <li><strong>时间压力</strong>：具体的天数</li>
            <li><strong>变更内容</strong>：你经历的具体变化</li>
            <li><strong>复用策略</strong>：你如何节省时间</li>
            <li><strong>结果</strong>：展示你成功交付</li>
        </ul>
    `,
    tips: `
        <p><strong>处理最后时刻变更的框架：</strong></p>
        <ol>
            <li><strong>Assess</strong>: 快速理解新需求</li>
            <li><strong>Communicate</strong>: 诚实告知可行性</li>
            <li><strong>Negotiate</strong>: 确定MVP scope</li>
            <li><strong>Maximize reuse</strong>: 不要全部推翻重来</li>
            <li><strong>Execute</strong>: 专注高优先级</li>
            <li><strong>Document</strong>: 记录延迟的内容</li>
        </ol>
        <p><strong>红旗：</strong>不要承诺impossible deadlines，这会让情况更糟</p>
    `
};
