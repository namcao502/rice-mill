import { hero, services, serviceSection, contact, nav } from '../lib/content'

test('hero has title and subtitle', () => {
  expect(hero.title).toBeTruthy()
  expect(hero.subtitle).toBeTruthy()
  expect(hero.ctaPrimary).toBeTruthy()
  expect(hero.ctaSecondary).toBeTruthy()
})

test('services has at least 3 items with icon, title, description', () => {
  expect(services.length).toBeGreaterThanOrEqual(3)
  services.forEach((s) => {
    expect(s.icon).toBeTruthy()
    expect(s.title).toBeTruthy()
    expect(s.description).toBeTruthy()
  })
})

test('contact has phone and address', () => {
  expect(contact.phone).toMatch(/^0\d{9}$/)
  expect(contact.address).toBeTruthy()
  expect(contact.hours).toBeTruthy()
})

test('nav has service label and href', () => {
  expect(nav.serviceLabel).toBeTruthy()
  expect(nav.serviceHref).toBe('#dich-vu')
})
