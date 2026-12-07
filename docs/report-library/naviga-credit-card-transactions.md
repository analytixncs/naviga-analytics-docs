---
id: naviga-credit-card-transactions
title: NAVIGA-Credit Card Transactions
sidebar_label: NAVIGA-Credit Card Transactions
---

# NAVIGA-Credit Card Transactions

**Type:** AR and GL

Credit Card Transaction Information

:::info NAVIGA-Credit Card Transactions Downloads

Credit Card Transaction Information

**Bundle (TGZ):** <a target="_blank" href="/downloads/report-library/naviga-credit-card-transactions.tgz">NAVIGA-Credit Card Transactions</a><br />
**Definition JSON:** <a target="_blank" href="/downloads/report-library/naviga-credit-card-transactions.json">naviga-credit-card-transactions.json</a>

:::

## Description
Credit Card Transaction Information

## Fields

| Label | Alias | Type | Hidden | Description |
|-------|-------|------|--------|-------------|
| Create Date | createDate | date |  | Date transaction created.  Can be considered the Charge Date |
| Create Time | createTime | time |  |  |
| Card Holder Name | cardHolderName | keyword_text |  | Name on the credit card |
| Payee Name ID | payeeNameId | double |  | Customer ID of the client making payment |
| Payee Name | payee_name_assoc_fullNameConv | keyword_text |  | Customer Name of the client making payment |
| Authorization Code | authorizationCode | keyword_text |  |  |
| Masked Credit Card Number | extCreditCardNumber | keyword_text |  |  |
| Credit Card Type | card_on_file_assoc_tknCreditCardType | keyword_text |  | If "Checking", then an ACH transaction otherwise type of card like VISA, MC, etc |
| Token Gateway Id | card_on_file_assoc_tknGatewayId | keyword_text |  |  |
| Charge Amount | chargeAmount | double |  |  |
| Expiry Month | expiryMonth | double |  | Card expiration month |
| Expiry Year | expiryYear | double |  | Card expiration year |
| Payee Type ID | payee_name_assoc_client_assoc_clientTypeId | keyword_text |  |  |
| Payee Type Desc | payee_name_assoc_client_assoc_clientTypeDesc | keyword_text |  |  |
| Contact Email Addresses | payee_name_assoc_employees_assoc_emailAddresses | keyword_text |  | Employee/contact email addresses.  If more than one, combined in a single comma delimited field |
| Decline Reason | declineReason | keyword_text |  |  |
| Autoclear Card on File ID | payee_name_assoc_client_assoc_a_r_auth_cc_to_charge_assoc_cardOnFileId | keyword_text |  | Id found in this doc -&gt; https://naviga-informer-docs.netlify.app/docs/informer/informer-mappings-gen-clients#auto-clear-balance |
| Billing Post Code | billingPostCode | keyword_text |  | Zipcode from the Credit Card Transaction. |

## Criteria

- **Create Date** is between ***INPUT*** <mark>🧩chargeDate__start</mark> and ***INPUT*** <mark>🧩chargeDate__end</mark>

## 🧩 Inputs

| Prompt | Type | Detail |
|--------|------|--------|
| Charge Date | date range |  |

## Flow

| # | Step | Detail |
|---|------|--------|
| 1 | Script: Flatten Email Addresses | **Used Saved Functions**<br />naviga.multiValuedToString |
