window.BQ_ANSWERS['technical-03'] = {
    situation: `
        <p>During my <span class="replaceable">[capstone project]</span> building a <span class="replaceable">[real-time collaborative code editor]</span>, we faced a critical technical challenge: when multiple users edited the same document simultaneously, their changes would conflict and sometimes <span class="replaceable">[overwrite each other, causing data loss]</span>.</p>
        <p>This was blocking our demo because real-time collaboration was the core feature.</p>
    `,
    task: `
        <p>I needed to <span class="scoring-point">solve the concurrent editing conflict problem</span> in a way that was technically sound and implementable within our <span class="replaceable">[remaining 3-week timeline]</span>.</p>
    `,
    action: `
        <p><span class="scoring-point">I approached this systematically:</span></p>
        <ul>
            <li><span class="scoring-point">1. Problem Analysis</span>:
                <ul>
                    <li>Reproduced the bug consistently with specific steps</li>
                    <li>Identified root cause: naive "last-write-wins" approach</li>
                    <li>Diagrammed the race condition scenarios</li>
                </ul>
            </li>
            <li><span class="scoring-point">2. Research Solutions</span>:
                <ul>
                    <li>Researched industry approaches: <span class="replaceable">[Operational Transformation (OT) and CRDTs]</span></li>
                    <li>Evaluated tradeoffs:
                        <ul>
                            <li>OT: Complex but proven (Google Docs)</li>
                            <li>CRDTs: Simpler conceptually but more state overhead</li>
                        </ul>
                    </li>
                    <li>Read academic papers and open-source implementations</li>
                </ul>
            </li>
            <li><span class="scoring-point">3. Solution Design</span>:
                <ul>
                    <li>Chose <span class="replaceable">[Yjs (CRDT library)]</span> for faster implementation</li>
                    <li>Designed integration with our existing <span class="replaceable">[WebSocket infrastructure]</span></li>
                    <li>Created test cases for edge cases (network partitions, late joins)</li>
                </ul>
            </li>
            <li><span class="scoring-point">4. Implementation</span>:
                <ul>
                    <li>Built proof-of-concept in <span class="replaceable">[2 days]</span></li>
                    <li>Integrated with main codebase over <span class="replaceable">[1 week]</span></li>
                    <li>Added comprehensive logging for debugging</li>
                    <li>Pair programmed with teammate for knowledge sharing</li>
                </ul>
            </li>
            <li><span class="scoring-point">5. Validation</span>:
                <ul>
                    <li>Tested with <span class="replaceable">[4 concurrent users]</span> editing aggressively</li>
                    <li>Ran overnight stress tests</li>
                    <li>Fixed edge cases discovered in testing</li>
                </ul>
            </li>
        </ul>
    `,
    result: `
        <ul>
            <li>Zero data loss in final product—<span class="scoring-point">concurrent editing worked flawlessly</span></li>
            <li>Supported <span class="replaceable">[up to 10 concurrent users]</span> in testing</li>
            <li>Demo received <span class="scoring-point">best in class recognition</span> from professors</li>
            <li>Learned deep knowledge of distributed systems concepts</li>
            <li>Created documentation that helped future teams with similar projects</li>
        </ul>
        <p><span class="scoring-point">Key insight</span>: The hardest technical problems usually have existing solutions in the industry—the skill is knowing how to research, evaluate, and adapt them to your context.</p>
    `,
    scoringPoints: [
        'Shows SYSTEMATIC DEBUGGING—reproduced and analyzed problem',
        'Demonstrates RESEARCH skills—explored multiple solutions',
        'Exhibits TECHNICAL JUDGMENT—evaluated tradeoffs thoughtfully',
        'Shows PRACTICAL DECISION MAKING—chose pragmatic over perfect',
        'Demonstrates IMPLEMENTATION skills—executed successfully',
        'Exhibits VALIDATION mindset—tested thoroughly',
        'Shows KNOWLEDGE SHARING—pair programmed, documented'
    ],
    replaceGuide: `
        <p><strong>常见的技术挑战类型：</strong></p>
        <ul>
            <li>性能优化（page load time, query speed）</li>
            <li>并发/同步问题</li>
            <li>内存泄漏</li>
            <li>复杂算法实现</li>
            <li>第三方API集成问题</li>
            <li>跨平台兼容性</li>
        </ul>
        <p><strong>STAR要素替换：</strong></p>
        <ul>
            <li><strong>S</strong>: 你遇到的具体技术问题</li>
            <li><strong>T</strong>: 为什么这个问题重要</li>
            <li><strong>A</strong>: 保持"分析→研究→设计→实现→验证"的流程</li>
            <li><strong>R</strong>: 量化的结果 + 学到了什么</li>
        </ul>
    `,
    tips: `
        <p><strong>技术问题回答要点：</strong></p>
        <ul>
            <li>简洁解释问题——面试官可能不了解你的领域</li>
            <li>展示 research 能力——你如何找到解决方案</li>
            <li>说明为什么选择这个方案（tradeoffs）</li>
            <li>不要只说"我解决了"——展示过程</li>
        </ul>
        <p><strong>准备follow-up：</strong></p>
        <ul>
            <li>如果重来，你会怎么做不同？</li>
            <li>其他方案为什么不选择？</li>
            <li>学到了什么可以应用到其他场景？</li>
        </ul>
    `
};
