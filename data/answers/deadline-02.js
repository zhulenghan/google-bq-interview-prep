window.BQ_ANSWERS['deadline-02'] = {
    situation: `
        <p>This is a <span class="scoring-point">judgment/decision-making scenario</span>. Imagine: I'm a PM, project has all approvals, and right before launch a friend suggests a helpful change.</p>
    `,
    task: `
        <p>I need to decide whether to incorporate this late change while respecting the approval process and project timeline.</p>
    `,
    action: `
        <p><span class="scoring-point">My decision framework:</span></p>
        <ul>
            <li><span class="scoring-point">1. Evaluate the Change Objectively</span>:
                <ul>
                    <li>Is it a genuine improvement or nice-to-have?</li>
                    <li>What's the scope of the change? (small tweak vs. significant rework)</li>
                    <li>Separate: is this a good idea? vs. is this the right time?</li>
                </ul>
            </li>
            <li><span class="scoring-point">2. Consider the Risks</span>:
                <ul>
                    <li><strong>Process risk</strong>: Approvals were based on current spec—changes may invalidate them</li>
                    <li><strong>Timeline risk</strong>: Last-minute changes often introduce bugs</li>
                    <li><strong>Scope creep risk</strong>: One change can lead to more</li>
                </ul>
            </li>
            <li><span class="scoring-point">3. Apply Decision Framework</span>:
                <table style="width:100%; border-collapse:collapse; font-size:14px; margin: 12px 0;">
                    <tr style="background:#f3f4f6;">
                        <td style="padding:8px; border:1px solid #ddd;"><strong>If...</strong></td>
                        <td style="padding:8px; border:1px solid #ddd;"><strong>Then...</strong></td>
                    </tr>
                    <tr>
                        <td style="padding:8px; border:1px solid #ddd;">Critical bug/security issue</td>
                        <td style="padding:8px; border:1px solid #ddd;">Fix it, re-seek approvals if needed</td>
                    </tr>
                    <tr>
                        <td style="padding:8px; border:1px solid #ddd;">Small, low-risk improvement</td>
                        <td style="padding:8px; border:1px solid #ddd;">Consider for Phase 2, document for future</td>
                    </tr>
                    <tr>
                        <td style="padding:8px; border:1px solid #ddd;">Significant change</td>
                        <td style="padding:8px; border:1px solid #ddd;">Thank friend, add to backlog, don't delay launch</td>
                    </tr>
                </table>
            </li>
            <li><span class="scoring-point">4. Handle the Relationship</span>:
                <ul>
                    <li>Thank my friend genuinely—they meant to help</li>
                    <li>Explain my reasoning: "Great idea, but incorporating now would require re-approval and risk the timeline"</li>
                    <li>Commit to considering it for next iteration</li>
                </ul>
            </li>
        </ul>
    `,
    result: `
        <p><span class="scoring-point">My likely decision:</span> Unless it's critical, I would <strong>proceed with the approved plan</strong> and add the suggestion to the backlog for Phase 2.</p>
        <p><span class="scoring-point">Why:</span></p>
        <ul>
            <li>Approval processes exist for good reasons—circumventing them sets bad precedent</li>
            <li>Last-minute changes increase risk disproportionately</li>
            <li>A launched product that can iterate is better than a delayed "perfect" product</li>
            <li>I can still incorporate the feedback in the next version</li>
        </ul>
    `,
    scoringPoints: [
        'Shows PROCESS RESPECT—understands why approvals matter',
        'Demonstrates JUDGMENT—evaluates change objectively',
        'Exhibits RISK AWARENESS—considers timeline/quality risks',
        'Shows RELATIONSHIP MANAGEMENT—handles friend gracefully',
        'Demonstrates DECISIVENESS—makes a clear decision',
        'Exhibits BALANCE—improvement vs. scope creep'
    ],
    replaceGuide: `
        <p><strong>这道题测试：</strong></p>
        <ul>
            <li>你是否尊重process</li>
            <li>你是否能resist scope creep</li>
            <li>你是否能对friends/peers say no gracefully</li>
            <li>你的decision-making framework</li>
        </ul>
        <p><strong>类似场景：</strong></p>
        <ul>
            <li>Code freeze后有人想加feature</li>
            <li>Demo前有人建议改design</li>
            <li>发布前有人发现"可以更好"的地方</li>
        </ul>
    `,
    tips: `
        <p><strong>回答要点：</strong></p>
        <ul>
            <li>不要直接说"不"也不要直接说"好"</li>
            <li>展示你有evaluation framework</li>
            <li>表明你理解process存在的原因</li>
            <li>展示你能平衡relationship和principle</li>
        </ul>
        <p><strong>好的回答会consider：</strong></p>
        <ul>
            <li>Change的impact和risk</li>
            <li>Timeline的重要性</li>
            <li>Process/approval的意义</li>
            <li>如何handle proposer</li>
        </ul>
    `
};
