import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class InventoryPage extends BasePage{
    
    async clickOnInventoryCard(inventoryName: string){
        await this.page.getByText(inventoryName).click();
    }
}