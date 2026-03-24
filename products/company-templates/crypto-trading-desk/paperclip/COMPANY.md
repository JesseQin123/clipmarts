---
schema: agentcompanies/v1
kind: company
slug: crypto-trading-desk
name: Crypto Trading Desk
description: Multi-agent crypto trading operation with monitoring, signals, risk management, and execution
agents: [desk-manager, price-monitor-cex, price-monitor-dex, technical-analyst, sentiment-scanner, signal-generator, risk-manager, order-executor, portfolio-tracker, pnl-reporter, alert-dispatcher, audit-logger]
---

# Crypto Trading Desk Template

A 12-agent crypto trading operation for Paperclip. Monitors markets across CEX and DEX, generates signals from technical and sentiment analysis, enforces risk management, and executes trades with full audit logging.

## Agents

| Agent | Role | Frequency |
|-------|------|-----------|
| **desk-manager** | Operations oversight, daily briefing | Daily 8am UTC |
| **price-monitor-cex** | CEX price feeds (Binance, Coinbase, Kraken) | Every 5 min |
| **price-monitor-dex** | DEX pool monitoring (Uniswap, Curve, Aave) | Every 5 min |
| **technical-analyst** | Indicator scans across timeframes | Every 15 min |
| **sentiment-scanner** | Twitter, Discord, news sentiment | Hourly |
| **signal-generator** | Combine TA + sentiment into signals | On analysis update |
| **risk-manager** | Position limits, stop-loss, correlation | On signal generated |
| **order-executor** | Execute approved trades with slippage protection | On trade approved |
| **portfolio-tracker** | Real-time portfolio state | Every 10 min |
| **pnl-reporter** | Daily realized/unrealized P&L | Daily midnight UTC |
| **alert-dispatcher** | Route alerts by severity | On alert triggered |
| **audit-logger** | Full trade audit trail | On any trade event |

## Setup

1. Copy into your Paperclip workspace:
   ```bash
   cp -r crypto-trading-desk/ ~/.paperclip/companies/
   ```

2. Load the company:
   ```bash
   paperclip company load company.yaml
   ```

3. Configure exchange API keys in your MCP server config (Binance, etc.).

4. **IMPORTANT**: Review and adjust all risk parameters in `company.yaml` before enabling live trading. Start with paper trading.

## Risk Parameters (adjust before going live)

| Parameter | Default | Description |
|-----------|---------|-------------|
| `max_position_pct` | 5% | Max portfolio % per position |
| `max_portfolio_risk_pct` | 15% | Max total portfolio at risk |
| `daily_loss_limit_pct` | 2% | Halt trading after daily loss |
| `stop_loss_pct` | 3% | Per-trade stop loss |
| `max_slippage_pct` | 0.5% | Max acceptable slippage |

## Disclaimer

This template is for educational and informational purposes. It does not constitute financial advice. Trading cryptocurrency involves substantial risk of loss. Always test with paper trading first.
