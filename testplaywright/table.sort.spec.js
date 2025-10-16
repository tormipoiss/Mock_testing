import { test, expect } from '@playwright/test';

test('DataTables: tabeli sorteerimise kontroll (Playwright)', async ({ page }) => {
  await page.goto('https://datatables.net/examples/basic_init/zero_configuration.html'); 

  await expect(page.locator('#example')).toBeVisible();

  const sortedNamesAtoZ = await page.locator('#example tbody tr td:nth-child(1)').allInnerTexts();

  const sortedNamesManualAtoZ = [...sortedNamesAtoZ].sort((a, b) => a.localeCompare(b, "en"));

  expect(sortedNamesAtoZ).toEqual(sortedNamesManualAtoZ)

  const nameSort = page.locator('#example thead th:nth-child(1)');
  await nameSort.click();
  await expect(nameSort).toHaveAttribute('aria-sort', 'descending'); // wait for sorted state

  const sortedNamesZtoA = await page.locator('#example tbody tr td:nth-child(1)').allInnerTexts();

  const sortedNamesManualZtoA = [...sortedNamesZtoA].sort((a, b) => b.localeCompare(a, "en"));

  expect(sortedNamesZtoA).toEqual(sortedNamesManualZtoA)

  const ageSort = page.locator('#example thead th:nth-child(4)');
  await ageSort.click();
  await expect(ageSort).toHaveAttribute('aria-sort', 'ascending'); // wait for sorted state

  const numbersGrowing = await page.locator('#example tbody tr td:nth-child(4)').allInnerTexts();

  const count = await numbersGrowing.length;

  let numbers = [];
  for (let i = 0; i < count; i++) {
      const numberString = numbersGrowing[i];
      let number = parseFloat(numberString);
      numbers.push(number);
  }

  let numbersSorted = [...numbers].sort((a, b) => a - b);

  expect(numbers).toEqual(numbersSorted)

  await ageSort.click();
  await expect(ageSort).toHaveAttribute('aria-sort', 'descending'); // wait for sorted state

  const numbersReducing = await page.locator('#example tbody tr td:nth-child(4)').allInnerTexts();

  const count2 = await numbersReducing.length;

  let numbers2 = [];
  for (let i = 0; i < count2; i++) {
      const numberString = await numbersReducing[i];
      let number = parseFloat(numberString);
      numbers2.push(number);
  }

  let numbersSorted2 = [...numbers2].sort((a, b) => b - a);

  expect(numbers2).toEqual(numbersSorted2)
});