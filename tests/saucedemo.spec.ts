import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import testData from '../fixtures/testdata.json';
import { InventoryPage } from '../pages/InventoryPage';
import { InventoryItemsPage } from '../pages/InventoryItemsPage';

test('TC001 - Verify that the user can login to the application', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const inventoryItemsPage = new InventoryItemsPage(page);

    await loginPage.goto(testData.url);
    await loginPage.login(testData.username, testData.password);
    await loginPage.verifyLoginSuccess();

    await inventoryPage.clickOnInventoryCard(testData.inventoryItemName);
    await inventoryItemsPage.verifyInventoryItemOpened(testData.inventoryItemName);
    await inventoryItemsPage.clickOnAddToCartButton();

  });