
import { test, expect, PASSWORD } from './fixtures.js';

const users = [
  { username: 'standard_user', expectedFail: false },
  { username: 'problem_user', expectedFail: true },
];

for (const user of users) {
  test(`sort harga dan checkout - ${user.username}`, async ({
    page, loginPage, inventoryPage, cartPage, checkoutPage,
  }) => {

    // problem_user diharapkan menemukan bug pada skenario pengujian.
    test.fail(
      user.expectedFail,
      'problem_user diharapkan gagal jika ditemukan bug pada aplikasi.'
    );

    // Login menggunakan user yang sedang diuji.
    await loginPage.goto();
    await loginPage.login(user.username, PASSWORD);

    // Urutkan produk dari harga termurah.
    await inventoryPage.sortBy('lohi');

    const teks = await inventoryPage.itemPrices.allTextContents();
    const harga = teks.map((t) => parseFloat(t.replace('$', '')));
    const urut = [...harga].sort((a, b) => a - b);

    expect(harga).toEqual(urut);

    // Tambahkan produk dan lanjutkan checkout.
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.openCart();
    await cartPage.checkout();

    // Isi informasi checkout sampai halaman Overview.
    await checkoutPage.fillInformation({
      firstName: 'Budi',
      lastName: 'Santoso',
      postalCode: '28711',
    });

    await expect(page.getByTestId('title')).toHaveText('Checkout: Overview');
  });
}
