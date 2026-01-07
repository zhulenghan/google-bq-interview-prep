window.BQ_ANSWERS['general-01'] = {
    situation: `
        <p><strong style="color: var(--action-color);">📌 Part 1: Reasonable Demands（合理要求）</strong></p>
        <p>During my <span class="replaceable">[senior year capstone project]</span>, my advisor set clear weekly milestones for our <span class="replaceable">[4-person team]</span> building a <span class="replaceable">[full-stack e-commerce platform]</span>.</p>
    `,
    task: `
        <p>I needed to deliver my assigned component—<span class="replaceable">[the shopping cart and checkout system]</span>—on schedule while coordinating with teammates.</p>
    `,
    action: `
        <p><span class="scoring-point">Why I considered these demands reasonable:</span></p>
        <ul>
            <li><span class="scoring-point">Clear expectations</span>: Each milestone had well-defined acceptance criteria</li>
            <li><span class="scoring-point">Realistic timeline</span>: Adequate buffer time between milestones</li>
            <li><span class="scoring-point">Support provided</span>: Weekly office hours for questions and blockers</li>
            <li><span class="scoring-point">Flexibility</span>: Open to scope adjustments if well-justified</li>
        </ul>
        <p>I responded by breaking down work into daily tasks and proactively communicating progress.</p>
    `,
    result: `
        <p>Delivered <span class="replaceable">[2 days ahead of schedule]</span> with <span class="replaceable">[95% test coverage]</span>. The reasonable structure enabled quality work without burnout.</p>

        <div style="border-top: 2px dashed var(--border-color); margin: 24px 0; padding-top: 24px;">
            <p><strong style="color: var(--situation-color);">📌 Part 2: Unreasonable Demands（不合理要求）</strong></p>
        </div>
    `,

    // 使用自定义字段存储 Part 2
    part2_situation: `
        <p>Midway through the same project, we received feedback requesting <span class="replaceable">[real-time chat + recommendation engine]</span> within <span class="replaceable">[one week]</span>—effectively doubling scope with no timeline extension.</p>
    `,
    part2_task: `
        <p>I needed to address this scope creep professionally while protecting project quality and team morale.</p>
    `,
    part2_action: `
        <p><span class="scoring-point">Why I considered this unreasonable:</span></p>
        <ul>
            <li><span class="scoring-point">Scope doubled</span> without additional time</li>
            <li><span class="scoring-point">No prior discussion</span> or warning</li>
            <li><span class="scoring-point">Would compromise quality</span> of existing features</li>
        </ul>
        <p><span class="scoring-point">How I responded:</span></p>
        <ul>
            <li><span class="scoring-point">Data-driven pushback</span>: Documented current velocity, projected <span class="replaceable">[3 weeks minimum]</span> for full scope</li>
            <li><span class="scoring-point">Proposed alternatives</span>: MVP chat now, recommendation engine as Phase 2</li>
            <li><span class="scoring-point">Solution-oriented framing</span>: "How can we maximize value within constraints?"</li>
            <li><span class="scoring-point">Remained respectful</span>: Didn't refuse outright, offered options</li>
        </ul>
    `,
    part2_result: `
        <p>Advisor agreed to phased approach. Delivered chat MVP on time, recommendation engine in next sprint. Learned the importance of <span class="scoring-point">professional pushback with data and alternatives</span>.</p>
    `,

    scoringPoints: [
        '【Reasonable】能识别什么让要求合理：clear criteria, realistic timeline, proper support',
        '【Reasonable】展示积极配合、主动沟通的态度',
        '【Unreasonable】能识别什么让要求不合理：scope creep, no resources, impossible timeline',
        '【Unreasonable】用数据说话，不是情绪化抱怨',
        '【Unreasonable】提出替代方案，不是简单拒绝',
        '【Unreasonable】保持专业和尊重，即使在pushback时',
        '【Both】展示成熟的职业判断力'
    ],
    replaceGuide: `
        <p><strong>Part 1 合理要求示例：</strong></p>
        <ul>
            <li>明确的项目milestone和deadline</li>
            <li>有足够资源支持的任务</li>
            <li>符合能力范围的挑战</li>
            <li>有learning opportunity的延伸任务</li>
        </ul>
        <p><strong>Part 2 不合理要求示例：</strong></p>
        <ul>
            <li>Scope creep without timeline change</li>
            <li>要求在不可能的时间完成任务</li>
            <li>没有资源/培训就要求做新领域的事</li>
            <li>要求同时处理多个conflicting priorities</li>
        </ul>
        <p><strong>⚠️ 不合理要求的红线（不要用这些例子）：</strong></p>
        <ul>
            <li>不要用manager人身攻击的例子</li>
            <li>不要用你完全无法处理的例子</li>
            <li>不要让自己显得抱怨或负面</li>
        </ul>
    `,
    tips: `
        <p><strong>这道题的核心：</strong></p>
        <ul>
            <li>两个部分都重要，但 <strong>unreasonable 部分更能展示你的能力</strong></li>
            <li>面试官想看你能区分合理/不合理</li>
            <li>更重要的是看你如何handle不合理要求</li>
        </ul>
        <p><strong>回答结构：</strong></p>
        <ol>
            <li>Part 1: Reasonable → 简短说明 + 为什么合理 + 你的配合态度</li>
            <li>Part 2: Unreasonable → 详细说明 + 为什么不合理 + 你如何应对</li>
        </ol>
        <p><strong>关键：即使pushback也要professional，提供solution而不是抱怨</strong></p>
    `
};
