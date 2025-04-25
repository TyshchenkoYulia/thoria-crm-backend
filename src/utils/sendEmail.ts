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
  },
  tls: {
    rejectUnauthorized: false
  }
})

export const TEMPLATES_DIR = path.join(process.cwd(), 'src', 'templates')

export const sendAuthenticationEmail = async (
  name: string,
  email: string,
  link: string
) => {
  try {
    const templatePath = path.join(TEMPLATES_DIR, 'registration-confirm.html')

    const htmlTemplate = await fs.readFile(templatePath, 'utf-8')

    const htmlPage = htmlTemplate
      .replace(/{{link}}/g, link)
      .replace(/{{name}}/g, name)

    await transporter.sendMail({
      from: config.SMTP_FROM,
      to: email,
      subject: 'Підтвердження реєстрації. @Topizdato',
      html: htmlPage
    })
  } catch (error) {
    throw new Error('Помилка відправлення листа.')
  }
}

export const sendPasswordResetEmail = async (
  name: string,
  email: string,
  link: string
) => {
  const templatePath = path.join(TEMPLATES_DIR, 'password-reset.html')
  try {
    const htmlTemplate = await fs.readFile(templatePath, 'utf-8')

    const htmlPage = htmlTemplate
      .replace(/{{link}}/g, link)
      .replace(/{{name}}/g, name)

    await transporter.sendMail({
      from: config.SMTP_FROM,
      to: email,
      subject: 'Відновлення паролю. @Topizdato',
      html: htmlPage
    })
  } catch (error) {
    throw new Error('Помилка відправлення листа.')
  }
}
