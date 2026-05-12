import { test, expect } from '@playwright/test';

export async function AbrirSiteQazando(page) {
  await page.goto('https://automationpratice.com.br');   
}
export async function ClicarEmCadastro(page) {
  await page.getByRole('link', { name: ' Cadastro' }).click();
}
export async function DigitarNome(page, nome) {
  await page.locator('#user').fill(nome);
}
export async function DigitarEmail(page) {
  await page.locator('#email').fill('teste@teste.com');
}
export async function DigitarSenha(page) {
  await page.locator('#password').fill('123456');
}
export async function ClicarEmCadastrar(page) {
  await page.getByRole('button', { name: 'Cadastrar' }).click();
}
export async function ValidarSeEstouLogado(page) {
  await expect(page.getByRole('heading', { name: 'Cadastro realizado!' })).toBeVisible();
}
export async function Cadastro(page, nome, email, senha) {
  await page.goto('https://automationpratice.com.br'); 
  await page.getByRole('link', { name: ' Cadastro' }).click();
  await page.locator('#user').fill(nome);
  await page.locator('#email').fill(email);
  await page.locator('#password').fill(senha);
  await page.getByRole('button', { name: 'Cadastrar' }).click();
  await expect(page.getByRole('heading', { name: 'Cadastro realizado!' })).toBeVisible();
}