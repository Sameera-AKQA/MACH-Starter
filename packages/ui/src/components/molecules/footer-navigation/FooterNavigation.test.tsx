import '@testing-library/jest-dom'
import { screen } from '@testing-library/react'

import { renderWithPageContext } from '@repo/ui/utils/testing'

import FooterNavigation, { FooterNavigationProps } from './FooterNavigation'

const defaultProps: FooterNavigationProps = {
  menu: [
    {
      title: 'WHO WE ARE',
      items: [
        { href: 'https://google.com', title: 'About' },
        { href: 'https://google.com', title: 'Meet the Board' },
        { href: 'https://google.com', title: 'Our Partners' },
        { href: 'https://google.com', title: 'Beneficiaries' },
      ],
    },
    {
      title: 'WHAT WE DO',
      items: [
        { href: 'https://google.com', title: 'Programs' },
        { href: 'https://google.com', title: 'Knowledge Center' },
        { href: 'https://google.com', title: 'Our Partners' },
        { href: 'https://google.com', title: 'Affiliates' },
      ],
    },
    {
      title: 'OUR STORIES',
      items: [
        { href: 'https://google.com', title: 'News' },
        { href: 'https://google.com', title: 'Our Programs' },
        { href: 'https://google.com', title: 'Communities' },
        { href: 'https://google.com', title: 'Example' },
      ],
    },
    {
      title: 'OUR PARTNERS',
      items: [
        { href: 'https://google.com', title: 'Our Process' },
        { href: 'https://google.com', title: 'Certifications' },
        { href: 'https://google.com', title: 'Benefactors' },
        { href: 'https://google.com', title: 'Example' },
      ],
    },
  ],
}

function renderComponent(props: Partial<FooterNavigationProps>, locale = 'en') {
  return renderWithPageContext({
    siteName: 'Site name',
    locale,
    children: <FooterNavigation {...{ ...defaultProps, ...props }} />,
  })
}
// Sample test
describe('Footer Navigation', () => {
  it('renders all links with default props', () => {
    renderComponent({ ...defaultProps })
    const links = screen.getAllByRole('link')
    expect(links.length).toBe(16)
  })
})
