import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class InventoryItemsPage extends BasePage{
    

    async verifyInventoryItemOpened(inventoryName: string){
        await expect(this.page.getByText(inventoryName)).toBeVisible();
    }

    async clickOnAddToCartButton(){
        await this.page.getByRole('button', { name: 'Add to cart' }).click();
    }
}