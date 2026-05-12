// @ts-check
import { test, expect } from '@playwright/test';
import { AbrirSiteQazando, ClicarEmCadastro, DigitarNome, DigitarEmail, DigitarSenha,  ClicarEmCadastrar, ValidarSeEstouLogado, Cadastro } from './cadastrohelper';

test('cadastro com sucesso', async ({ page }) => {
await page.goto('https://automationpratice.com.br')
await page.getByRole('link', { name: 'Cadastro' }).click();
await page.locator('#user').fill('erika cristina');
await page.locator('#email').fill('erikacrs13@gmail.com');
await page.locator('#password').fill('123456');
await page.getByRole('button', { name: 'Cadastrar' }).click();
await page.getByRole('button', { name: 'OK' }).click();
await page.getByRole('link', { name: 'Orders' }).click();
await page.getByRole('link', { name: 'view' }).nth(2).click();
await page.getByRole('button', { name: 'Go Back' }).click();
});

test('cadastro com nome vazio', async ({ page }) => {
await page.goto('https://automationpratice.com.br')
await page.getByRole('link', { name: 'Cadastro' }).click();
await page.locator('#user').fill('');
await page.locator('#email').fill('erikacrs13@gmail.com');
await page.locator('#password').fill('123456');
await page.getByRole('button', { name: 'Cadastrar' }).click();
});

test('cadastro com email inválido', async ({ page }) => {
await page.goto('https://automationpratice.com.br')
await page.getByRole('link', { name: 'Cadastro' }).click();
await page.locator('#user').fill('erika cristina');
await page.locator('#email').fill('erikacrs13gmail.com');
await page.locator('#password').fill('123456');
await page.getByRole('button', { name: 'Cadastrar' }).click();
});

test('cadastro com senha inválida', async ({ page }) => {
await page.goto('https://automationpratice.com.br')
await page.getByRole('link', { name: 'Cadastro' }).click();
await page.locator('#user').fill('erika cristina');
await page.locator('#email').fill('erikacrs13@gmail.com');
await page.locator('#password').fill('12345');
await page.getByRole('button', { name: 'Cadastrar' }).click();
});

test('cadastro com sucesso2', async ({ page }) => {
  await AbrirSiteQazando(page);
  await ClicarEmCadastro(page);
  await DigitarNome(page, "erika critina");
  await DigitarEmail(page);
  await DigitarSenha(page);
  await ClicarEmCadastrar(page); 
  await ValidarSeEstouLogado(page);
});

test('cadastro com sucesso3', async ({ page }) => {
  await Cadastro(page, 'erika cristina',  'erikacrs13@gtmail.com', '123456' );
});
