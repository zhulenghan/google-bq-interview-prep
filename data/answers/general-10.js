window.BQ_ANSWERS['general-10'] = {
    situation: `
        <p>For my <span class="replaceable">[senior capstone project]</span>, our team was building a <span class="replaceable">[healthcare appointment scheduling platform]</span>. With <span class="replaceable">[3 weeks until the final demo]</span>, our client (a local clinic) suddenly requested adding <span class="replaceable">[telehealth video integration]</span>—a critical feature for post-pandemic needs that wasn't in the original scope.</p>
        <p>The team was already stretched thin finishing the core features.</p>
    `,
    task: `
        <p>As the <span class="replaceable">[technical lead]</span>, I needed to <span class="scoring-point">assess feasibility, plan execution, and deliver the critical feature</span> without compromising the existing timeline or team morale.</p>
    `,
    action: `
        <p><span class="scoring-point">I implemented a rapid response plan:</span></p>
        <ul>
            <li><span class="scoring-point">Quick Assessment</span> (Day 1):
                <ul>
                    <li>Called emergency team meeting to assess capacity</li>
                    <li>Researched video API options (<span class="replaceable">[Twilio, Daily.co, Zoom SDK]</span>)</li>
                    <li>Estimated minimum viable feature: <span class="replaceable">[~40 hours of work]</span></li>
                </ul>
            </li>
            <li><span class="scoring-point">Scope Negotiation</span>:
                <ul>
                    <li>Met with client to align on MVP: basic 1-on-1 video calls, no recording or multi-party</li>
                    <li>Agreed to defer "nice-to-have" original features to post-demo</li>
                </ul>
            </li>
            <li><span class="scoring-point">Resource Optimization</span>:
                <ul>
                    <li>I took ownership of the video integration (my strongest area)</li>
                    <li>Redistributed other tasks to balance workload</li>
                    <li>Set up daily 15-min standups to catch blockers early</li>
                </ul>
            </li>
            <li><span class="scoring-point">Technical Execution</span>:
                <ul>
                    <li>Chose <span class="replaceable">[Daily.co]</span> for simplest integration</li>
                    <li>Implemented incrementally: Day 1-3 basic call, Day 4-5 UI, Day 6 testing</li>
                    <li>Used <span class="replaceable">[feature flags]</span> to not disrupt main development</li>
                </ul>
            </li>
            <li><span class="scoring-point">Risk Management</span>:
                <ul>
                    <li>Prepared fallback: if video failed, we'd demo with screen share simulation</li>
                    <li>Scheduled demo rehearsals 2 days before to catch issues</li>
                </ul>
            </li>
        </ul>
    `,
    result: `
        <ul>
            <li>Delivered working video feature <span class="replaceable">[2 days before deadline]</span></li>
            <li>Demo went smoothly—client was <span class="scoring-point">thrilled with the addition</span></li>
            <li>Project received <span class="replaceable">[highest grade in the class]</span></li>
            <li>Clinic actually <span class="replaceable">[deployed our project for real use]</span></li>
            <li>Team maintained good morale—no one burned out</li>
        </ul>
        <p><span class="scoring-point">Key learnings</span>: Tight deadlines require ruthless prioritization, clear communication, and willingness to take ownership of the critical path.</p>
    `,
    scoringPoints: [
        'Shows LEADERSHIP under pressure—took charge of critical situation',
        'Demonstrates QUICK ASSESSMENT—evaluated options rapidly',
        'Exhibits SCOPE MANAGEMENT—negotiated MVP, deferred non-critical items',
        'Shows OWNERSHIP—took on the hardest part personally',
        'Demonstrates RISK MANAGEMENT—had backup plans',
        'Exhibits COMMUNICATION—daily standups, client alignment',
        'Shows DELIVERY—met deadline with quality'
    ],
    replaceGuide: `
        <p><strong>可替换的紧急项目场景：</strong></p>
        <ul>
            <li>实习期间紧急feature request</li>
            <li>黑客马拉松限时交付</li>
            <li>课程项目需求变更</li>
            <li>生产环境紧急bug修复</li>
            <li>demo前发现重大问题</li>
        </ul>
        <p><strong>替换关键点：</strong></p>
        <ul>
            <li><strong>时间压力</strong>：具体的天数/小时</li>
            <li><strong>技术方案</strong>：你使用的具体技术</li>
            <li><strong>团队协作</strong>：如何分配任务</li>
            <li><strong>量化结果</strong>：具体的成功指标</li>
        </ul>
    `,
    tips: `
        <p><strong>紧急项目的回答框架：</strong></p>
        <ol>
            <li><strong>Assess</strong>: 快速评估情况和可行性</li>
            <li><strong>Prioritize</strong>: 确定MVP，延迟non-essential</li>
            <li><strong>Communicate</strong>: 与stakeholders对齐期望</li>
            <li><strong>Execute</strong>: 有结构地执行</li>
            <li><strong>Deliver</strong>: 按时交付，展示结果</li>
        </ol>
        <p><strong>加分点：</strong></p>
        <ul>
            <li>提到风险管理/备选方案</li>
            <li>提到如何保护团队不过度劳累</li>
            <li>展示技术决策能力（选择最快的技术路径）</li>
        </ul>
    `
};
