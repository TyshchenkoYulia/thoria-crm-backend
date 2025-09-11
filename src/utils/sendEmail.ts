import fs from 'node:fs/promises'
import path from 'node:path'
import nodemailer, { Transporter } from 'nodemailer'
import config from '../config/config'

const transporter: Transporter = nodemailer.createTransport({
  host: config.SMTP_HOST,
  port: Number(config.SMTP_PORT),
  secure: false,
  auth: {
    user: config.SMTP_USER,
    pass: config.SMTP_PASSWORD
  }
})

export const TEMPLATES_DIR = path.join(process.cwd(), 'src', 'templates')

export const sendAuthenticationEmail = async (
  firstName: string,
  lastName: string,
  email: string,
  link: string
) => {
  try {
    const templatePath = path.join(TEMPLATES_DIR, 'registration-confirm.html')

    const htmlTemplate = await fs.readFile(templatePath, 'utf-8')

    const htmlPage = htmlTemplate
      .replace(/{{link}}/g, link)
      .replace(/{{firstName}}/g, firstName)
      .replace(/{{lastName}}/g, lastName)

    await transporter.sendMail({
      from: config.SMTP_FROM,
      to: email,
      subject: 'Підтвердження реєстрації. THORIAcrm',
      html: htmlPage
    })
  } catch (error) {
    console.error('Помилка SMTP:', error)
    throw new Error('Помилка відправлення листа.')
  }
}

export const sendPasswordResetEmail = async (
  firstName: string,
  lastName: string,
  email: string,
  link: string
  // resetPasswordLink: string
) => {
  const templatePath = path.join(TEMPLATES_DIR, 'password-reset.html')
  try {
    const htmlTemplate = await fs.readFile(templatePath, 'utf-8')

    const htmlPage = htmlTemplate
      .replace(/{{link}}/g, link)
      .replace(/{{firstName}}/g, firstName)
      .replace(/{{lastName}}/g, lastName)
    // .replace(/{{resetPasswordLink}}/g, resetPasswordLink)

    await transporter.sendMail({
      from: config.SMTP_FROM,
      to: email,
      subject: 'Відновлення паролю. THORIAcrm',
      html: htmlPage
    })
  } catch (error) {
    throw new Error('Помилка відправлення листа.')
  }
}

export const sendPasswordChangedConfirmationEmail = async (
  firstName: string,
  lastName: string,
  email: string,
  resetPasswordLink: string
  // info: { date: string; browser: string; region: string }
) => {
  const templatePath = path.join(
    TEMPLATES_DIR,
    'password-change-confirmation.html'
  )

  try {
    const htmlTemplate = await fs.readFile(templatePath, 'utf-8')

    const htmlPage = htmlTemplate
      .replace(/{{firstName}}/g, firstName)
      .replace(/{{lastName}}/g, lastName)
      .replace(/{{resetPasswordLink}}/g, resetPasswordLink)
    // .replace(/{{date}}/g, info.date)
    // .replace(/{{browser}}/g, info.browser)
    // .replace(/{{region}}/g, info.region)

    await transporter.sendMail({
      from: config.SMTP_FROM,
      to: email,
      subject: 'Підтвердження зміни паролю. THORIAcrm',
      html: htmlPage
    })
  } catch (error) {
    throw new Error('Помилка відправлення листа.')
  }
}
