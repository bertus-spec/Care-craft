# TODO: Reorganize Admin Section - Remove Manual Donation Amount & Auto Progress Update

## Current Status
- Admin can manually set "Donasi Terkumpul" when creating/updating donations
- Donations don't automatically update progress
- Need to implement automatic progress updates when users donate

## Tasks to Complete

### 1. Database Schema Changes
- [ ] Add donation_transactions table to schema.sql
- [ ] Create PHP script to handle donation transactions

### 2. Admin Panel Modifications
- [ ] Remove "Donasi Terkumpul" field from admin.html donation form
- [ ] Update create_donation.php to not handle current_amount
- [ ] Update update_donation.php to not handle current_amount

### 3. Donation Processing
- [ ] Create process_donation.php script to handle individual donations
- [ ] Update authentication.js processAuthenticatedDonation to call new endpoint
- [ ] Update script-donation-modal.js to use new donation processing

### 4. Progress Display Updates
- [ ] Ensure progress bars update automatically after donations
- [ ] Test automatic progress calculation

### 5. Testing
- [ ] Test donation creation without current_amount field
- [ ] Test automatic progress updates when users donate
- [ ] Verify progress display accuracy
