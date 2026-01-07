window.BQ_ANSWERS['ambiguity-05'] = {
    situation: `
        <p>During <span class="replaceable">[finals week]</span>, I faced three critical deadlines converging:</p>
        <ul>
            <li><span class="replaceable">[Algorithm final exam]</span> - worth 40% of grade, in 3 days</li>
            <li><span class="replaceable">[Database project demo]</span> - team presentation, in 2 days, not yet integrated</li>
            <li><span class="replaceable">[Internship coding assessment]</span> - 48-hour window, expiring in 2 days, for my top-choice company</li>
        </ul>
        <p>All three were critical—I couldn't simply drop any of them.</p>
    `,
    task: `
        <p>I needed to <span class="scoring-point">strategically prioritize and allocate my limited time</span> to maximize outcomes across all three commitments.</p>
    `,
    action: `
        <p><span class="scoring-point">I applied a structured prioritization framework:</span></p>
        <ul>
            <li><span class="scoring-point">Step 1: List & Assess</span>:
                <table style="width:100%; margin:10px 0; border-collapse:collapse; font-size:14px;">
                    <tr style="background:#f3f4f6;">
                        <td style="padding:8px;border:1px solid #ddd;"><strong>Task</strong></td>
                        <td style="padding:8px;border:1px solid #ddd;"><strong>Deadline</strong></td>
                        <td style="padding:8px;border:1px solid #ddd;"><strong>Impact if Missed</strong></td>
                        <td style="padding:8px;border:1px solid #ddd;"><strong>Effort Needed</strong></td>
                    </tr>
                    <tr>
                        <td style="padding:8px;border:1px solid #ddd;">DB Project</td>
                        <td style="padding:8px;border:1px solid #ddd;">2 days</td>
                        <td style="padding:8px;border:1px solid #ddd;">High (team depends on me)</td>
                        <td style="padding:8px;border:1px solid #ddd;">~8 hours</td>
                    </tr>
                    <tr>
                        <td style="padding:8px;border:1px solid #ddd;">Internship OA</td>
                        <td style="padding:8px;border:1px solid #ddd;">2 days</td>
                        <td style="padding:8px;border:1px solid #ddd;">Very High (career impact)</td>
                        <td style="padding:8px;border:1px solid #ddd;">~4 hours</td>
                    </tr>
                    <tr>
                        <td style="padding:8px;border:1px solid #ddd;">Algo Exam</td>
                        <td style="padding:8px;border:1px solid #ddd;">3 days</td>
                        <td style="padding:8px;border:1px solid #ddd;">High (40% of grade)</td>
                        <td style="padding:8px;border:1px solid #ddd;">~12 hours</td>
                    </tr>
                </table>
            </li>
            <li><span class="scoring-point">Step 2: Identify Dependencies & Flexibility</span>:
                <ul>
                    <li>DB Project: Teammates waiting on my <span class="replaceable">[API integration]</span>—blocking others</li>
                    <li>OA: Fixed 48-hour window, can't reschedule</li>
                    <li>Exam: Most preparation, but can optimize study approach</li>
                </ul>
            </li>
            <li><span class="scoring-point">Step 3: Prioritization Decision</span>:
                <ol>
                    <li><strong>Day 1 Morning</strong>: Complete DB integration (unblock team first)</li>
                    <li><strong>Day 1 Evening</strong>: Start internship OA (when fresh)</li>
                    <li><strong>Day 2</strong>: Finish OA, attend DB demo rehearsal</li>
                    <li><strong>Day 2 Evening + Day 3</strong>: Focused exam prep</li>
                </ol>
            </li>
            <li><span class="scoring-point">Step 4: Optimize Exam Prep</span>:
                <ul>
                    <li>Used past exams to focus on high-yield topics</li>
                    <li>Studied in Pomodoro intervals to maintain focus</li>
                    <li>Skipped low-probability topics to save time</li>
                </ul>
            </li>
        </ul>
    `,
    result: `
        <ul>
            <li>DB Project: Demo went smoothly, received <span class="replaceable">[A]</span></li>
            <li>Internship OA: <span class="replaceable">[Passed all test cases]</span>, advanced to interview</li>
            <li>Algo Exam: <span class="replaceable">[88%]</span>—not my best, but solid given constraints</li>
            <li>Ultimately received <span class="replaceable">[the internship offer]</span></li>
        </ul>
        <p><span class="scoring-point">Key insight</span>: When everything is urgent, the key is to identify what truly can't be moved (hard deadlines, team dependencies) versus what has some flexibility. It's also okay to accept "good enough" on some things to excel on the highest-impact items.</p>
    `,
    scoringPoints: [
        'Shows SYSTEMATIC APPROACH—used clear criteria for prioritization',
        'Demonstrates IMPACT THINKING—considered consequences of each option',
        'Exhibits DEPENDENCY AWARENESS—unblocked others first',
        'Shows TIME ESTIMATION—realistic about effort needed',
        'Demonstrates OPTIMIZATION—worked smart, not just hard',
        'Exhibits TRADEOFF ACCEPTANCE—okay with "good enough" where appropriate',
        'Shows RESULTS—delivered on all commitments'
    ],
    replaceGuide: `
        <p><strong>常见的多deadline冲突场景：</strong></p>
        <ul>
            <li>期末考试 + 项目 + 面试</li>
            <li>工作中多个feature同时到期</li>
            <li>实习工作 + 学校作业</li>
            <li>多个客户/stakeholder同时需要deliverable</li>
        </ul>
        <p><strong>替换关键点：</strong></p>
        <ul>
            <li><strong>具体任务</strong>：使用你的真实情况</li>
            <li><strong>评估标准</strong>：deadline、impact、effort</li>
            <li><strong>优先级决策</strong>：展示你的思考过程</li>
            <li><strong>结果</strong>：最好都成功，或解释tradeoff</li>
        </ul>
    `,
    tips: `
        <p><strong>多deadline优先级框架：</strong></p>
        <ol>
            <li>List all tasks with deadlines</li>
            <li>Assess: Impact if missed? Effort required?</li>
            <li>Identify: Dependencies? Hard vs soft deadlines?</li>
            <li>Prioritize: Unblock others first, then highest impact</li>
            <li>Execute: Work in focused blocks</li>
            <li>Accept tradeoffs: "Good enough" is sometimes optimal</li>
        </ol>
        <p><strong>关键词：</strong>Eisenhower Matrix, dependencies, time-boxing, satisficing</p>
    `
};
