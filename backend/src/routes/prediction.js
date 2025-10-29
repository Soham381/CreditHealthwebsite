const express = require('express');
const router = express.Router();

// Mock prediction endpoint - replace with real AI microservice call
router.post('/', async (req, res) => {
  // Accepts a body like { data: { creditUtilization: 72, missedPayments: 1 } }
  // For now, return a mock prediction and explanation
  const predictedChange = -12; // points
  const reason = 'High credit utilization (78%) and one missed EMI last month.';
  const recommendations = [
    'Reduce credit utilization to under 30% by paying down balances.',
    'Set up auto-pay for EMIs to avoid missed payments.'
  ];
  res.json({ predictedChange, reason, recommendations });
});

module.exports = router;
