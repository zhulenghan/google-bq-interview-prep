window.BQ_ANSWERS['technical-05'] = {
    situation: `
        <p>During my <span class="replaceable">[internship]</span>, we deployed a new version of the <span class="replaceable">[user authentication service]</span> on a Friday afternoon. Within <span class="replaceable">[2 hours]</span>, customer support started getting reports: <span class="replaceable">[~15% of users couldn't log in]</span>. The error was intermittent and hard to reproduce.</p>
        <p>I was the one who had implemented the key change in this release.</p>
    `,
    task: `
        <p>I needed to <span class="scoring-point">quickly diagnose and fix the production issue</span> to restore service for affected users, while managing the incident properly.</p>
    `,
    action: `
        <p><span class="scoring-point">I followed an incident response approach:</span></p>
        <ul>
            <li><span class="scoring-point">1. Immediate Triage</span> (first 10 minutes):
                <ul>
                    <li>Notified my manager and team lead immediately</li>
                    <li>Checked monitoring dashboards—saw spike in <span class="replaceable">[401 errors]</span></li>
                    <li>Assessed severity: ~15% of users, critical path (login)</li>
                </ul>
            </li>
            <li><span class="scoring-point">2. Consider Rollback</span>:
                <ul>
                    <li>Discussed with team lead: rollback vs. fix forward</li>
                    <li>Decided to <span class="replaceable">[attempt quick fix first (30-min timebox)]</span> since we had ideas</li>
                    <li>Kept rollback ready as fallback</li>
                </ul>
            </li>
            <li><span class="scoring-point">3. Root Cause Investigation</span>:
                <ul>
                    <li>Compared failed vs. successful requests in logs</li>
                    <li>Noticed pattern: failures correlated with <span class="replaceable">[users with special characters in email]</span></li>
                    <li>Found the bug: my new code didn't <span class="replaceable">[URL-encode email parameter]</span> properly</li>
                </ul>
            </li>
            <li><span class="scoring-point">4. Fix & Deploy</span>:
                <ul>
                    <li>Wrote fix in <span class="replaceable">[15 minutes]</span></li>
                    <li>Got emergency code review from senior engineer</li>
                    <li>Deployed hotfix through expedited pipeline</li>
                    <li>Monitored for <span class="replaceable">[30 minutes]</span> to confirm fix worked</li>
                </ul>
            </li>
            <li><span class="scoring-point">5. Post-Incident</span>:
                <ul>
                    <li>Wrote incident report documenting timeline, cause, fix</li>
                    <li>Proposed preventive measures for future</li>
                    <li>Added <span class="replaceable">[test cases for special character emails]</span></li>
                </ul>
            </li>
        </ul>
    `,
    result: `
        <ul>
            <li>Issue resolved within <span class="replaceable">[1 hour of detection]</span></li>
            <li>~15% of users restored to full functionality</li>
            <li>Added <span class="replaceable">[5 new edge case tests]</span> to prevent regression</li>
            <li>Incident report led to team adopting <span class="replaceable">[mandatory email validation tests]</span></li>
            <li>Manager appreciated my <span class="scoring-point">"ownership and transparency"</span> in handling the issue I caused</li>
        </ul>
        <p><span class="scoring-point">Key learning</span>: Owning your mistakes and responding professionally is more important than never making mistakes. The key is fast detection, transparent communication, and preventing recurrence.</p>
    `,
    scoringPoints: [
        'Shows OWNERSHIP—didn\'t hide that their change caused issue',
        'Demonstrates INCIDENT RESPONSE skills—systematic approach',
        'Exhibits COMMUNICATION—notified stakeholders immediately',
        'Shows JUDGMENT—considered rollback vs. fix forward',
        'Demonstrates ROOT CAUSE ANALYSIS—found actual bug',
        'Exhibits THOROUGHNESS—post-incident review and prevention',
        'Shows MATURITY—learned and improved from mistake'
    ],
    replaceGuide: `
        <p><strong>常见的production bug场景：</strong></p>
        <ul>
            <li>API endpoint失败</li>
            <li>数据库连接问题</li>
            <li>内存泄漏导致服务crash</li>
            <li>配置错误</li>
            <li>第三方服务集成失败</li>
            <li>边界条件未处理</li>
        </ul>
        <p><strong>替换关键点：</strong></p>
        <ul>
            <li><strong>bug类型</strong>：使用你遇到的真实问题</li>
            <li><strong>检测方式</strong>：监控告警、用户反馈等</li>
            <li><strong>修复过程</strong>：保持incident response流程</li>
            <li><strong>预防措施</strong>：你后续做了什么防止再发生</li>
        </ul>
    `,
    tips: `
        <p><strong>Production bug回答框架：</strong></p>
        <ol>
            <li><strong>Detect</strong>: 如何发现问题</li>
            <li><strong>Assess</strong>: 影响范围和严重性</li>
            <li><strong>Communicate</strong>: 通知相关人员</li>
            <li><strong>Triage</strong>: rollback还是fix forward</li>
            <li><strong>Fix</strong>: root cause和解决方案</li>
            <li><strong>Verify</strong>: 确认修复有效</li>
            <li><strong>Prevent</strong>: 后续预防措施</li>
        </ol>
        <p><strong>关键：展示ownership，不要甩锅</strong></p>
    `
};
