window.BQ_ANSWERS['technical-01'] = {
    situation: `
        <p>This is a <span class="scoring-point">hypothetical scenario question</span> testing product thinking and problem-solving. Let me walk through how I would approach this:</p>
        <p>I'm on the Google Photos team responsible for a smile detection feature. Users have reported that the feature sometimes incorrectly identifies non-smiling faces as smiling (false positives), causing frustration when organizing photos.</p>
    `,
    task: `
        <p>I need to systematically <span class="scoring-point">identify false positives</span> and <span class="scoring-point">implement solutions</span> to improve the feature's accuracy while maintaining user trust.</p>
    `,
    action: `
        <p><span class="scoring-point">My approach would be:</span></p>
        <ul>
            <li><span class="scoring-point">1. Define & Measure the Problem</span>:
                <ul>
                    <li>Establish metrics: False Positive Rate (FPR), precision, recall</li>
                    <li>Set up logging to track when users manually uncategorize "smiling" photos</li>
                    <li>Analyze user feedback and support tickets for patterns</li>
                    <li>Create a labeled validation dataset with ground truth</li>
                </ul>
            </li>
            <li><span class="scoring-point">2. Identify Root Causes</span>:
                <ul>
                    <li>Analyze false positive examples: Are there common patterns?
                        <ul>
                            <li>Specific demographics underrepresented in training data?</li>
                            <li>Certain lighting conditions?</li>
                            <li>Expressions similar to smiles (squinting, laughing without smiling)?</li>
                            <li>Cultural differences in smile expressions?</li>
                        </ul>
                    </li>
                    <li>A/B test threshold adjustments to understand precision-recall tradeoffs</li>
                </ul>
            </li>
            <li><span class="scoring-point">3. Implement Solutions</span>:
                <ul>
                    <li><strong>Short-term</strong>: Adjust confidence threshold (trade recall for precision)</li>
                    <li><strong>Medium-term</strong>: Improve training data diversity, add hard negative mining</li>
                    <li><strong>Long-term</strong>: Consider multi-class classification (genuine smile vs. other expressions)</li>
                    <li><strong>User-facing</strong>: Add easy "not a smile" feedback mechanism</li>
                </ul>
            </li>
            <li><span class="scoring-point">4. Validate & Monitor</span>:
                <ul>
                    <li>A/B test changes with holdout group</li>
                    <li>Monitor user correction rates as proxy for accuracy</li>
                    <li>Set up alerts for sudden accuracy drops</li>
                </ul>
            </li>
        </ul>
    `,
    result: `
        <p><span class="scoring-point">Expected outcomes of this approach:</span></p>
        <ul>
            <li>Quantified baseline and clear improvement targets</li>
            <li>Data-driven understanding of failure modes</li>
            <li>Balanced solution addressing both model and UX</li>
            <li>Continuous feedback loop for ongoing improvement</li>
        </ul>
        <p><span class="scoring-point">Key principles I applied</span>: Define before solving, measure before optimizing, and always consider the user experience alongside technical accuracy.</p>
    `,
    scoringPoints: [
        'Shows STRUCTURED THINKING—didn\'t jump to solutions',
        'Demonstrates METRICS MINDSET—defined how to measure success',
        'Exhibits ROOT CAUSE ANALYSIS—investigated patterns',
        'Shows ML AWARENESS—understands precision/recall tradeoffs',
        'Demonstrates USER EMPATHY—considered user feedback mechanisms',
        'Exhibits BIAS AWARENESS—considered demographic representation',
        'Shows END-TO-END THINKING—short, medium, long-term solutions'
    ],
    replaceGuide: `
        <p><strong>这是假设性问题，不需要真实经历</strong></p>
        <p><strong>但你可以用类似的框架回答其他ML/产品问题：</strong></p>
        <ul>
            <li>如何提升推荐系统准确性</li>
            <li>如何检测spam/fraud</li>
            <li>如何处理用户投诉</li>
        </ul>
        <p><strong>通用框架：</strong></p>
        <ol>
            <li>Define metrics & measurement</li>
            <li>Analyze root causes</li>
            <li>Propose tiered solutions</li>
            <li>Validate & monitor</li>
        </ol>
    `,
    tips: `
        <p><strong>回答假设性问题的技巧：</strong></p>
        <ul>
            <li>不要立刻给答案——先展示思考过程</li>
            <li>Ask clarifying questions（即使是自问自答）</li>
            <li>Think out loud，展示structured thinking</li>
            <li>考虑多个角度：technical、user、business</li>
        </ul>
        <p><strong>Google特别看重：</strong></p>
        <ul>
            <li>Data-driven approach</li>
            <li>User focus</li>
            <li>Scalable solutions</li>
            <li>Bias and fairness considerations</li>
        </ul>
    `
};
