window.BQ_ANSWERS['ambiguity-02'] = {
    situation: `
        <p>During my <span class="replaceable">[group software engineering course project]</span>, our <span class="replaceable">[5-person team]</span> was split on a critical decision: whether to use <span class="replaceable">[GraphQL or REST API]</span> for our <span class="replaceable">[e-commerce backend]</span>.</p>
        <ul>
            <li>2 teammates strongly favored GraphQL (flexibility, single endpoint)</li>
            <li>2 teammates preferred REST (simplicity, more resources/tutorials)</li>
            <li>1 teammate was neutral but confused by the debate</li>
        </ul>
        <p>Discussions were going in circles for <span class="replaceable">[3 days]</span>, blocking our progress.</p>
    `,
    task: `
        <p>I needed to <span class="scoring-point">facilitate alignment and help the team reach a decision</span> that everyone could commit to, without having positional authority.</p>
    `,
    action: `
        <p><span class="scoring-point">I stepped up to facilitate the decision-making process:</span></p>
        <ul>
            <li><span class="scoring-point">Reframe the Discussion</span>:
                <ul>
                    <li>Called a dedicated meeting specifically for this decision</li>
                    <li>Shifted from "GraphQL vs REST" to "What does our project actually need?"</li>
                    <li>Established ground rules: focus on requirements, not preferences</li>
                </ul>
            </li>
            <li><span class="scoring-point">Objective Criteria Development</span>:
                <ul>
                    <li>Listed our project's actual requirements:
                        <ul>
                            <li>Simple CRUD operations (product, user, order)</li>
                            <li>Team learning curve matters (limited time)</li>
                            <li>Frontend has fixed data needs</li>
                        </ul>
                    </li>
                    <li>Created evaluation matrix weighted by project priorities</li>
                </ul>
            </li>
            <li><span class="scoring-point">Fair Hearing</span>:
                <ul>
                    <li>Gave each side 5 minutes for uninterrupted pitch</li>
                    <li>Asked clarifying questions without judgment</li>
                    <li>Summarized both positions to show understanding</li>
                </ul>
            </li>
            <li><span class="scoring-point">Guide to Consensus</span>:
                <ul>
                    <li>Applied criteria objectively: REST scored higher for our specific case</li>
                    <li>Acknowledged GraphQL benefits, proposed learning it for future personal projects</li>
                    <li>Asked: "Can everyone commit to REST even if it wasn't your first choice?"</li>
                </ul>
            </li>
        </ul>
    `,
    result: `
        <ul>
            <li>Team agreed on REST within <span class="replaceable">[1 hour]</span> meeting (after 3 days of stalemate)</li>
            <li>Everyone committed genuinely—no lingering resentment</li>
            <li>The REST implementation went smoothly, finishing <span class="replaceable">[ahead of schedule]</span></li>
            <li>Team asked me to facilitate future technical decisions</li>
            <li>Several teammates later said they appreciated the <span class="scoring-point">"fair process"</span></li>
        </ul>
        <p><span class="scoring-point">Key insight</span>: Getting people on the same page isn't about proving who's right—it's about creating a fair process where everyone feels heard and decisions are based on shared criteria.</p>
    `,
    scoringPoints: [
        'Shows LEADERSHIP without authority—stepped up to facilitate',
        'Demonstrates STRUCTURED APPROACH to decision-making',
        'Exhibits ACTIVE LISTENING—heard all perspectives fairly',
        'Shows FOCUS ON CRITERIA—moved from opinions to requirements',
        'Demonstrates CONSENSUS BUILDING—got genuine commitment',
        'Exhibits EMOTIONAL INTELLIGENCE—managed group dynamics',
        'Shows RESULTS—resolved stalemate efficiently'
    ],
    replaceGuide: `
        <p><strong>常见的需要统一意见的场景：</strong></p>
        <ul>
            <li>技术栈选择</li>
            <li>架构决策</li>
            <li>工作分配方式</li>
            <li>项目优先级</li>
            <li>meeting时间安排</li>
            <li>代码规范制定</li>
        </ul>
        <p><strong>替换关键点：</strong></p>
        <ul>
            <li><strong>分歧内容</strong>：任何技术或流程决策</li>
            <li><strong>你的角色</strong>：可以是facilitator、mediator、或提出解决方案的人</li>
            <li><strong>过程</strong>：保持"重构问题→建立标准→公平倾听→引导共识"框架</li>
        </ul>
    `,
    tips: `
        <p><strong>统一意见的技巧：</strong></p>
        <ol>
            <li><strong>Separate people from positions</strong>: 关注问题，不是谁说的</li>
            <li><strong>Focus on interests, not positions</strong>: "为什么你想要GraphQL？"</li>
            <li><strong>Generate options</strong>: 可能有第三种方案</li>
            <li><strong>Use objective criteria</strong>: 避免主观争论</li>
            <li><strong>Commit to decision</strong>: 确保所有人都会执行</li>
        </ol>
        <p><strong>避免：</strong></p>
        <ul>
            <li>强迫少数服从多数（没有buy-in）</li>
            <li>让经理来决定（除非真的必要）</li>
            <li>无限期推迟决定</li>
        </ul>
    `
};
