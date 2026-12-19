# TokenWise – Product Metrics

## 1. North Star Metric

The North Star Metric for TokenWise is **Monthly Completed Workload Analyses**.

It measures how many workload analyses users successfully complete each month and receive useful cost estimates or optimization recommendations.

This metric is more meaningful than Daily Active Users (DAU) because LLM cost analysis is a task-based activity that businesses may perform occasionally rather than every day.

## 2. Input Metrics

Three supporting metrics will help measure product performance:

### 1. Workload Completion Rate
Percentage of users who start an analysis and successfully reach the results page.

### 2. Recommendation Engagement Rate
Percentage of users who review or interact with at least one model recommendation.

### 3. Report-to-Call Conversion Rate
Percentage of completed reports that lead to a Meterline sales conversation.

These metrics help evaluate usability, recommendation value, and business potential.

## 3. Instrumentation

The application can track the following events:

- `analysis_started`
- `analysis_completed`
- `results_viewed`
- `recommendation_viewed`
- `report_shared`
- `sales_cta_clicked`

Events can be recorded through backend analytics or a privacy-conscious analytics service. Personally identifiable information should not be included in analytics events.

## 4. Measurement Approach

Metrics should be reviewed weekly and monthly.

The team should compare completed analyses, completion rates, recommendation engagement, and sales CTA activity over time.

Initial targets should be treated as hypotheses until real user activity is collected.

## 5. Direction-Changing Metric

If fewer than 20% of users who start an analysis complete it, the product team should investigate onboarding complexity, confusing input fields, validation errors, and calculation failures.

If users complete reports but rarely review recommendations, the recommendation presentation should be improved.

If reports generate interest but no sales conversations, the team should review the CTA and target audience.

## 6. Conclusion

TokenWise should measure meaningful workload analyses rather than daily visits. The selected metrics connect product usability, optimization value, and potential business growth.