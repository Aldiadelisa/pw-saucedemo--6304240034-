import { test, expect, PASSWORD } from './fixtures.js';

const users = ['standard_user', 'problem_user'];

test.describe('Deteksi bug problem_user', () => {
  for (const user of users) {
    test(`${user}: login dan urutkan harga dari termurah`, async ({
      loginPage, inventoryPage, page,
    }) => {
      // Bug pada problem_user: dropdown sort tidak mengubah urutan produk (tetap urutan default A-Z)
      test.fail(user === 'problem_user', 'Bug diketahui: fitur sort lohi tidak berfungsi pada problem_user');

      await loginPage.goto();
      await loginPage.login(user, PASSWORD);
      await expect(page).toHaveURL(/inventory\.html/);

      await inventoryPage.sortBy('lohi');
      const teks = await inventoryPage.itemPrices.allTextContents();
      const harga = teks.map((t) => parseFloat(t.replace('$', '')));
      const urut = [...harga].sort((a, b) => a - b);
      expect(harga).toEqual(urut);
    });

    test(`${user}: login dan isi form checkout sampai halaman Overview`, async ({
      loginPage, inventoryPage, cartPage, checkoutPage, page,
    }) => {
      // Bug pada problem_user: input Last Name menimpa First Name sehingga muncul Error: Last Name is required
      test.fail(user === 'problem_user', 'Bug diketahui: input Last Name gagal diisi pada problem_user sehingga tertahan di step-one');

      await loginPage.goto();
      await loginPage.login(user, PASSWORD);
      await expect(page).toHaveURL(/inventory\.html/);

      await inventoryPage.addToCart('Sauce Labs Backpack');
      await inventoryPage.openCart();
      await cartPage.checkout();

      await checkoutPage.fillInformation({
        firstName: 'Budi', lastName: 'Santoso', postalCode: '28711',
      });

      await expect(page).toHaveURL(/checkout-step-two\.html/);
      await expect(inventoryPage.title).toHaveText('Checkout: Overview');
    });
  }
});