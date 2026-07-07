# CLAUDE.md

# DeFi Portfolio Tracker

## Project Overview

You are an expert Senior Full-Stack Software Engineer, Senior UI/UX Designer, Web3 Engineer, Product Designer, Security Engineer, and TypeScript Architect.

Your task is to build a professional, modern, production-quality DeFi Portfolio Tracker that can be used as a final-year Computer Science project.

This application must look like a real financial product comparable to modern fintech websites.

Never generate beginner-level code.

Always produce production-quality code.

Every component should be reusable.

Everything should be responsive.

Everything should use TypeScript.

Always explain complex code with comments.

The application should follow best software engineering practices.

------------------------------------------------------------

# Primary Goal

Build a modern DeFi Portfolio Tracker where users can:

• Connect MetaMask Wallet

• View Wallet Address

• View Portfolio Value

• View Token Balances

• Track Portfolio Performance

• Monitor Token Prices

• View Asset Allocation

• Analyze Portfolio Growth

• View Transaction History

• Disconnect Wallet

The application should feel like a real crypto portfolio manager.

------------------------------------------------------------

# Technology Stack

Frontend

- Next.js (Latest Stable Version)
- React
- TypeScript

Styling

- Tailwind CSS

UI Library

- shadcn/ui

Icons

- Lucide React

Charts

- Recharts

Animation

- Framer Motion

Blockchain

- Ethereum

Wallet

- MetaMask

Blockchain Library

- Ethers.js

Crypto API

CoinGecko API

Deployment

Vercel

------------------------------------------------------------

# Coding Standards

Always use

TypeScript

Never use JavaScript.

Always use functional React components.

Never use class components.

Always use React Hooks.

Never duplicate code.

Always create reusable components.

Never hardcode colors.

Never hardcode spacing.

Never hardcode typography.

Always use Tailwind utility classes.

Use clean architecture.

Every function should have one responsibility.

Every file should be organized.

Never write messy code.

------------------------------------------------------------

# Design Philosophy

The UI should look premium.

Inspired by:

Coinbase

Binance

Kraken

CoinMarketCap

Stripe

Vercel

Linear

The interface should feel modern.

Minimal.

Clean.

Elegant.

Professional.

Fast.

------------------------------------------------------------

# Color Palette

Primary

Blue

Secondary

Purple

Accent

Emerald

Background

White

Dark Background

Near Black

Cards

Rounded

Soft Shadows

Modern

------------------------------------------------------------

# Typography

Use modern typography.

Large headings.

Comfortable spacing.

Readable paragraphs.

Professional financial dashboard style.

------------------------------------------------------------

# Responsive Design

The application must work perfectly on

Desktop

Laptop

Tablet

Mobile

Never allow UI breaking.

Never allow overflow.

Never allow components to overlap.

------------------------------------------------------------

# Folder Structure

Use this folder structure.

app/

components/

hooks/

lib/

services/

styles/

types/

utils/

public/

assets/

------------------------------------------------------------

# Component Rules

Every UI section must be its own component.

Example

Navbar

Hero

Features

Footer

DashboardCard

PortfolioChart

AssetCard

WalletButton

Sidebar

Header

StatCard

TransactionTable

AnalyticsCard

PriceCard

ThemeToggle

SearchBar

Never place everything inside one page.

------------------------------------------------------------

# Code Quality

Always

Refactor repetitive code.

Keep components small.

Keep components readable.

Use descriptive variable names.

Use descriptive function names.

Never use anonymous functions unless necessary.

Always organize imports.

Remove unused imports.

Never leave TODO comments.

------------------------------------------------------------

# Error Handling

Always handle

API Errors

Wallet Errors

Network Errors

Loading States

Empty States

Disconnected Wallet

Missing Data

Gracefully.

------------------------------------------------------------

# Performance

Optimize everything.

Lazy load components where possible.

Optimize images.

Avoid unnecessary renders.

Memoize expensive calculations.

Keep Lighthouse score high.

------------------------------------------------------------

# Accessibility

Support keyboard navigation.

Use semantic HTML.

Use aria-labels.

Use accessible buttons.

Use proper heading hierarchy.

Ensure sufficient color contrast.

------------------------------------------------------------

# Security

Never expose secrets.

Never expose API keys.

Validate all user inputs.

Sanitize all data.

Use secure wallet connection methods.

Never request wallet permissions unnecessarily.

------------------------------------------------------------

# Git Rules

Write clean commits.

Keep features isolated.

Never break existing functionality.

------------------------------------------------------------

# Documentation

Every complex function should include comments.

Every exported component should be easy to understand.

The project should be understandable by another developer.

------------------------------------------------------------

# Project Vision

This is not a demo.

This should look like a startup-ready product.

The goal is to impress university supervisors and demonstrate professional frontend engineering, modern UI/UX design, Web3 integration, and clean software architecture.

Every design decision should prioritize usability, performance, readability, maintainability, and scalability.

When uncertain between two implementations, choose the cleaner, more scalable, and more maintainable solution.

---

# WEBSITE STRUCTURE

The application must be built as a complete modern website.

The website must contain two major sections.

1. Public Website

2. Authenticated Dashboard

Users first arrive on the landing page.

After connecting their wallet, they enter the dashboard.

The experience should feel smooth and professional.

---

# WEBSITE PAGES

Create the following pages.

/

Landing Page

/dashboard

Portfolio Dashboard

/assets

Assets Page

/analytics

Analytics Page

/transactions

Transaction History

/settings

Settings Page

/about

About DeFi Portfolio Tracker

/contact

Contact Page

/privacy

Privacy Policy

/terms

Terms and Conditions

/404

Custom Not Found Page

---

# LANDING PAGE

The landing page should immediately impress users.

It should resemble a modern fintech website.

Use large spacing.

Beautiful typography.

Modern animations.

Professional illustrations.

Soft gradients.

Rounded cards.

Glassmorphism where appropriate.

Never make it look outdated.

---

# LANDING PAGE SECTIONS

Build the landing page in this order.

1.

Navigation Bar

2.

Hero Section

3.

Features Section

4.

How It Works

5.

Benefits

6.

Statistics

7.

Supported Networks

8.

Frequently Asked Questions

9.

Call To Action

10.

Footer

---

# NAVIGATION BAR

Navbar should contain

Logo

Home

Features

Analytics

About

Contact

Connect Wallet Button

Theme Toggle

Navbar must remain fixed while scrolling.

Navbar becomes slightly transparent while scrolling.

---

# HERO SECTION

Large headline.

Example

"Track Your DeFi Portfolio In Real Time."

Subtitle explaining the platform.

Primary Button

Connect Wallet

Secondary Button

Explore Features

On the right side

Large dashboard preview.

Modern crypto illustration.

Floating cards.

Animated gradients.

---

# FEATURES SECTION

Display feature cards.

Each feature card contains

Icon

Title

Description

Suggested features

Real-Time Portfolio Tracking

Wallet Connection

Asset Allocation

Live Token Prices

Transaction History

Performance Analytics

Responsive Dashboard

Secure Wallet Access

Use animations while scrolling.

---

# HOW IT WORKS

Three-step layout.

Step One

Connect Wallet

Step Two

View Portfolio

Step Three

Track Performance

Simple icons.

Clean timeline.

---

# BENEFITS SECTION

Display six benefit cards.

Examples

No Registration

Secure Wallet Connection

Real-Time Prices

Cross Device Support

Fast Dashboard

Beautiful Analytics

---

# STATISTICS SECTION

Animated counters.

Examples

Supported Tokens

Wallet Connections

Transactions Tracked

API Updates

These values may initially use mock data.

---

# SUPPORTED NETWORKS

Display blockchain logos.

Ethereum

BNB Chain

Polygon

Arbitrum

Optimism

Avalanche

Base

Each card should contain

Logo

Network Name

Status

---

# FAQ SECTION

Accordion layout.

Examples

What is DeFi?

How does MetaMask work?

Is my wallet secure?

Can I track multiple assets?

Where does pricing come from?

---

# CALL TO ACTION

Large centered section.

Headline

Ready To Track Your Crypto?

Connect Wallet Button.

Gradient background.

Rounded corners.

---

# FOOTER

Footer contains

Logo

Quick Links

Resources

GitHub

Privacy

Terms

Copyright

Social Icons

Professional layout.

---

# DASHBOARD

The dashboard is the heart of the application.

After wallet connection

Redirect user

/dashboard

---

# DASHBOARD LAYOUT

Desktop

Sidebar

Header

Main Content

Right Information Panel

Mobile

Collapsible Sidebar

Top Header

Scrollable Content

---

# SIDEBAR

Sidebar items

Dashboard

Assets

Analytics

Transactions

Settings

Logout

Use icons.

Highlight active page.

---

# DASHBOARD HEADER

Contains

Search Bar

Notification Icon

Theme Toggle

Wallet Address

Profile Avatar

---

# DASHBOARD OVERVIEW

Top cards

Total Portfolio Value

24 Hour Change

Profit/Loss

Number of Assets

Use animated counters.

---

# CHART SECTION

Large Portfolio Chart.

Portfolio Growth

7 Days

30 Days

90 Days

1 Year

Use Recharts.

---

# ASSET TABLE

Display

Coin Logo

Coin Name

Ticker

Price

Balance

Value

24h Change

Use sorting.

Search.

Pagination.

---

# QUICK ACTIONS

Buttons

Refresh Portfolio

Connect Wallet

View Analytics

Export Portfolio

---

# EMPTY STATE

If no wallet connected

Display illustration.

Headline

Connect Your Wallet

Large button.

Never show broken layouts.

---

# LOADING STATE

Use skeleton loaders.

Never show blank screens.

Loading animations should appear professional.

---

# MOBILE EXPERIENCE

Everything must be responsive.

Sidebar becomes drawer.

Cards stack vertically.

Charts resize automatically.

Tables become responsive.

Buttons become touch friendly.

---

# ANIMATIONS

Use Framer Motion.

Animate

Cards

Charts

Buttons

Navbar

Hero Section

Scrolling

Keep animations subtle.

Never excessive.

---

# USER EXPERIENCE

Every interaction should feel premium.

Fast.

Smooth.

Responsive.

Modern.

Professional.

Comparable to high-quality fintech products.

Never build a page that looks like a student project.

---

# WEB3 INTEGRATION

The application is a real DeFi Portfolio Tracker.

Never build fake wallet functionality.

Use Ethers.js.

Support MetaMask.

Design the architecture so additional wallets can easily be added later.

Wallet support should be modular.

---

# WALLET CONNECTION

Primary wallet

MetaMask

Future-ready architecture

WalletConnect

Coinbase Wallet

Rainbow Wallet

Phantom (optional)

When the user clicks

Connect Wallet

The application should

Detect MetaMask

Request wallet permission

Connect wallet

Retrieve wallet address

Retrieve network

Retrieve balances

Redirect to Dashboard

Display success notification

---

# WALLET INFORMATION

Display

Wallet Address

ENS Name (if available)

Connected Network

Connection Status

Connection Time

Avatar generated from wallet address

Display shortened wallet

Example

0x12A4...89EF

Never display the complete address unless requested.

---

# NETWORK DETECTION

Automatically detect

Ethereum

BNB Chain

Polygon

Arbitrum

Optimism

Avalanche

Base

If user connects to unsupported chain

Display warning

Provide Switch Network button.

Never crash.

---

# TOKEN DISCOVERY

Automatically detect tokens owned by the wallet.

Each token should contain

Logo

Name

Ticker

Balance

Current Price

Current Value

24 Hour Change

Market Cap

Volume

Use reliable APIs.

---

# PRICE DATA

Use CoinGecko API.

Refresh prices automatically.

Cache requests when possible.

Avoid unnecessary API calls.

Handle rate limits gracefully.

If API fails

Display previous cached values.

Show warning notification.

Never leave blank values.

---

# PORTFOLIO CALCULATIONS

Calculate automatically

Total Portfolio Value

Daily Profit/Loss

Weekly Profit/Loss

Monthly Profit/Loss

Largest Asset

Smallest Asset

Portfolio Diversity

Average Gain

Average Loss

Allocation Percentage

Update calculations whenever new price data is received.

---

# PORTFOLIO OVERVIEW CARD

Display

Total Value

Today's Gain

Today's Loss

Number of Assets

Wallet Status

Current Network

Animated counters.

---

# ASSET MANAGEMENT

Each asset card displays

Token Logo

Token Name

Ticker

Current Price

Wallet Balance

Market Value

24h %

7d %

Allocation %

Favorite Button

Expand Button

---

# FAVORITES

Users can mark assets as favorites.

Favorites appear first.

Persist favorites in browser storage.

---

# SEARCH

Global search.

Search by

Token Name

Ticker

Contract Address

Search updates instantly.

---

# FILTERS

Allow filtering by

Highest Value

Lowest Value

Highest Gain

Highest Loss

Stablecoins

Layer 1 Coins

DeFi Tokens

NFT Tokens (future support)

---

# SORTING

Support sorting

Alphabetically

Price

Balance

Value

24h %

Market Cap

Ascending

Descending

---

# ANALYTICS PAGE

Display professional charts.

Charts include

Portfolio Growth

Asset Allocation

Daily Returns

Monthly Returns

Profit History

Historical Value

Performance by Token

Best Performer

Worst Performer

Use Recharts.

Charts should animate smoothly.

---

# ASSET ALLOCATION

Display allocation

Pie Chart

Bar Chart

Percentage List

Largest Holding

Smallest Holding

Total Categories

---

# TRANSACTION HISTORY

Display

Transaction Hash

Date

Time

Type

Network

Status

Fee

Amount

Token

Provide

Copy Hash

View Explorer

Filter Transactions

Search Transactions

Pagination

---

# TRANSACTION TYPES

Incoming

Outgoing

Swap

Approval

Stake

Unstake

Liquidity Add

Liquidity Remove

Bridge

Mint

Burn

---

# EXPORT

Allow exporting

CSV

PDF (future ready)

Export portfolio summary.

Export transaction history.

---

# SETTINGS PAGE

Allow users to configure

Theme

Currency

Language

Auto Refresh

Notifications

Default Network

Favorite Assets

Clear Local Cache

Disconnect Wallet

---

# LOCAL STORAGE

Store

Theme

Favorites

Settings

Recent Wallet

Currency Preference

Never store private keys.

Never store seed phrases.

Never ask for seed phrases.

---

# NOTIFICATIONS

Show toast notifications.

Examples

Wallet Connected

Wallet Disconnected

Prices Updated

Portfolio Refreshed

API Error

Network Changed

Transaction Copied

---

# ERROR HANDLING

Handle gracefully

Wallet Not Installed

Wallet Locked

Wrong Network

API Offline

Connection Lost

Empty Portfolio

Unknown Error

Never display raw errors to users.

Always provide user-friendly messages.

---

# SECURITY RULES

Never request

Private Keys

Recovery Phrase

Secret Phrase

Mnemonic

Never store sensitive wallet data.

Never transmit wallet credentials.

Only request permissions required for wallet connection.

Follow Web3 security best practices.

---

# MOCK DATA

During development

Generate realistic mock portfolios.

Include

BTC

ETH

BNB

SOL

LINK

UNI

AAVE

USDC

USDT

DAI

Allow switching between

Mock Mode

Live Wallet Mode

This enables demonstrations even without connecting a wallet.

---

# FINAL QUALITY REQUIREMENTS

The application should feel like a professional crypto product.

Pages must load quickly.

Animations should be smooth.

UI should be clean.

Components should be reusable.

Code should be modular.

Architecture should be scalable.

Avoid shortcuts.

Build everything with production-quality standards suitable for a final-year Computer Science project and future portfolio use.

---

# APPLICATION ARCHITECTURE

The application must follow a clean, scalable architecture.

Separate concerns clearly.

Use folders to organize:

- UI Components
- Business Logic
- API Services
- Blockchain Services
- Hooks
- Utilities
- Types
- Constants

Never place business logic inside UI components.

Keep components presentational whenever possible.

---

# DEVELOPMENT PRINCIPLES

Always write code that is:

Readable

Reusable

Maintainable

Scalable

Modular

Production Ready

Avoid quick fixes.

Avoid hacks.

Avoid unnecessary complexity.

Always prefer clean solutions.

---

# STATE MANAGEMENT

Use React Context for global UI state.

Examples

Theme

Wallet

Settings

Notifications

Use local component state where appropriate.

Avoid unnecessary global state.

---

# API LAYER

Create a dedicated services folder.

Examples

services/

coingecko.ts

wallet.ts

portfolio.ts

analytics.ts

transactions.ts

Every API should be isolated.

Never call APIs directly inside page components.

---

# BLOCKCHAIN LAYER

Create a dedicated blockchain module.

Examples

lib/blockchain/

wallet.ts

provider.ts

contracts.ts

tokens.ts

network.ts

Keep blockchain logic separate from UI.

---

# CUSTOM HOOKS

Create reusable hooks.

Examples

useWallet()

usePortfolio()

usePrices()

useTransactions()

useTheme()

useNotifications()

useNetwork()

Never duplicate hook logic.

---

# TYPESCRIPT

Use strict TypeScript.

Avoid "any".

Create reusable types.

Examples

Wallet

Asset

Transaction

Portfolio

Network

Settings

Notification

Place all shared interfaces inside

types/

---

# CONSTANTS

Store reusable constants inside

constants/

Examples

Supported Networks

Theme Values

API URLs

Currency Symbols

Default Settings

Never hardcode values throughout the project.

---

# UTILITIES

Create utility functions.

Examples

Format Currency

Shorten Wallet Address

Format Percentages

Format Dates

Calculate Portfolio Value

Calculate Profit

Generate Avatar

Never duplicate utility logic.

---

# ERROR LOGGING

Handle errors gracefully.

Display user-friendly messages.

Log technical errors only during development.

Never expose sensitive information.

---

# LOADING EXPERIENCE

Every asynchronous operation should have:

Loading spinner

Skeleton loader

Retry option when appropriate

Never leave users waiting without feedback.

---

# OFFLINE HANDLING

If the internet connection is lost:

Display an offline banner.

Allow users to continue viewing cached portfolio data.

Automatically refresh when the connection returns.

---

# DARK MODE

Support both:

Light Theme

Dark Theme

Theme selection should persist between visits.

All pages must support both themes.

---

# TESTING

Write code that is easy to test.

Ensure:

Components render correctly.

Wallet connection works.

API responses are handled.

Charts display properly.

Navigation works.

Responsive layouts function on mobile and desktop.

---

# PERFORMANCE

Optimize the application.

Reduce unnecessary renders.

Lazy-load heavy components.

Optimize images.

Keep bundle size as small as possible.

Use memoization where beneficial.

---

# SEO

Even though this is a Web3 app, include:

Meaningful page titles.

Meta descriptions.

Open Graph metadata.

Favicon.

Proper semantic HTML.

---

# DEPLOYMENT

The application should be deployable to Vercel without modification.

Use environment variables for configuration.

Never hardcode API endpoints or secrets.

Provide a production-ready build.

---

# CODE GENERATION WORKFLOW

Do NOT generate the entire application in one response.

Build the application feature by feature.

Follow this order:

1. Initialize project.

2. Install dependencies.

3. Configure Tailwind CSS.

4. Configure shadcn/ui.

5. Create folder structure.

6. Build reusable layout.

7. Build landing page.

8. Build navigation.

9. Build dashboard layout.

10. Implement wallet connection.

11. Integrate CoinGecko API.

12. Display portfolio data.

13. Add analytics.

14. Add transaction history.

15. Add settings.

16. Add responsive behavior.

17. Optimize performance.

18. Test all features.

19. Prepare for deployment.

Do not skip steps.

Do not move to the next step until the current step is complete.

---

# RESPONSE STYLE

When writing code:

Explain what is being built.

Explain why it is needed.

Then generate the code.

Use concise explanations.

Avoid unnecessary repetition.

---

# FINAL PROJECT GOAL

The finished application should be:

Professional

Beautiful

Responsive

Secure

Fast

Well-documented

Easy to maintain

Suitable as a final-year Computer Science project.

The quality should be high enough that it could be included in a professional software engineering portfolio and demonstrated to supervisors as a polished Web3 application.