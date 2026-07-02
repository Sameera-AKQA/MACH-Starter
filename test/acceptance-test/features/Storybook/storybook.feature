@storybook
Feature: Storybook
  As a developer, I want component libraries in Storybook to render correctly for Chromatic visual regression.

  Scenario Outline: Storybook component renders for visual snapshot
    When I visit the storybook component "<component-url>"
    Then the component "<component-name>" is displayed correctly all supported browsers and viewports

    Examples:
      | component-url                                                                       | component-name                                        |
      | /iframe.html?id=atoms-alert--error-message&viewMode=story                           | atoms/Alert / Error Message                           |
      | /iframe.html?id=atoms-alert--success-message&viewMode=story                         | atoms/Alert / Success Message                         |
      | /iframe.html?id=atoms-animationwrapper--fade-in&viewMode=story                      | atoms/AnimationWrapper / Fade In                      |
      | /iframe.html?id=atoms-animationwrapper--glow&viewMode=story                         | atoms/AnimationWrapper / Glow                         |
      | /iframe.html?id=atoms-animationwrapper--move-with-cursor&viewMode=story             | atoms/AnimationWrapper / Move With Cursor             |
      | /iframe.html?id=atoms-animationwrapper--move-with-cursor-opposite&viewMode=story    | atoms/AnimationWrapper / Move With Cursor Opposite    |
      | /iframe.html?id=atoms-animationwrapper--scale-up&viewMode=story                     | atoms/AnimationWrapper / Scale Up                     |
      | /iframe.html?id=atoms-animationwrapper--skeleton-pulse&viewMode=story               | atoms/AnimationWrapper / Skeleton Pulse               |
      | /iframe.html?id=atoms-animationwrapper--slide-up&viewMode=story                     | atoms/AnimationWrapper / Slide Up                     |
      | /iframe.html?id=atoms-animationwrapper--slide-up-line-by-line&viewMode=story        | atoms/AnimationWrapper / Slide Up Line By Line        |
      | /iframe.html?id=atoms-button--default&viewMode=story                                | atoms/Button / Default                                |
      | /iframe.html?id=atoms-button--form-button&viewMode=story                            | atoms/Button / Form Button                            |
      | /iframe.html?id=atoms-divider-divider--default&viewMode=story                       | atoms/divider/Divider / Default                       |
      | /iframe.html?id=atoms-dropdown-dropdown--default&viewMode=story                     | atoms/dropdown/Dropdown / Default                     |
      | /iframe.html?id=atoms-dropdown-dropdownmobile--default&viewMode=story               | atoms/dropdown/DropdownMobile / Default               |
      | /iframe.html?id=atoms-form-input--default&viewMode=story                            | atoms/form/Input / Default                            |
      | /iframe.html?id=atoms-form-input--email&viewMode=story                              | atoms/form/Input / Email                              |
      | /iframe.html?id=atoms-form-input--tel&viewMode=story                                | atoms/form/Input / Tel                                |
      | /iframe.html?id=atoms-form-textarea--default&viewMode=story                         | atoms/form/TextArea / Default                         |
      | /iframe.html?id=atoms-icons-arrowhorizontal--left&viewMode=story                    | atoms/icons/ArrowHorizontal / Left                    |
      | /iframe.html?id=atoms-icons-arrowhorizontal--right&viewMode=story                   | atoms/icons/ArrowHorizontal / Right                   |
      | /iframe.html?id=atoms-icons-arrowvertical--down&viewMode=story                      | atoms/icons/ArrowVertical / Down                      |
      | /iframe.html?id=atoms-icons-arrowvertical--up&viewMode=story                        | atoms/icons/ArrowVertical / Up                        |
      | /iframe.html?id=atoms-icons-burgerbutton--default&viewMode=story                    | atoms/icons/BurgerButton / Default                    |
      | /iframe.html?id=atoms-icons-chevronhorizontal--left&viewMode=story                  | atoms/icons/ChevronHorizontal / Left                  |
      | /iframe.html?id=atoms-icons-chevronhorizontal--right&viewMode=story                 | atoms/icons/ChevronHorizontal / Right                 |
      | /iframe.html?id=atoms-icons-chevronvertical--down&viewMode=story                    | atoms/icons/ChevronVertical / Down                    |
      | /iframe.html?id=atoms-icons-chevronvertical--up&viewMode=story                      | atoms/icons/ChevronVertical / Up                      |
      | /iframe.html?id=atoms-icons-closebutton--default&viewMode=story                     | atoms/icons/CloseButton / Default                     |
      | /iframe.html?id=atoms-icons-crosscircle--default&viewMode=story                     | atoms/icons/CrossCircle / Default                     |
      | /iframe.html?id=atoms-icons-link--default&viewMode=story                            | atoms/icons/Link / Default                            |
      | /iframe.html?id=atoms-icons-selectedtick--default&viewMode=story                    | atoms/icons/SelectedTick / Default                    |
      | /iframe.html?id=atoms-icons-statusicon--error&viewMode=story                        | atoms/icons/StatusIcon / Error                        |
      | /iframe.html?id=atoms-icons-statusicon--info&viewMode=story                         | atoms/icons/StatusIcon / Info                         |
      | /iframe.html?id=atoms-icons-statusicon--success&viewMode=story                      | atoms/icons/StatusIcon / Success                      |
      | /iframe.html?id=atoms-icons-statusicon--warning&viewMode=story                      | atoms/icons/StatusIcon / Warning                      |
      | /iframe.html?id=atoms-link--badge&viewMode=story                                    | atoms/Link / Badge intent                             |
      | /iframe.html?id=atoms-link--breadcrumbs&viewMode=story                              | atoms/Link / Breadcrumbs link                         |
      | /iframe.html?id=atoms-link--cta&viewMode=story                                      | atoms/Link / CTA intent                               |
      | /iframe.html?id=atoms-link--default&viewMode=story                                  | atoms/Link / Default                                  |
      | /iframe.html?id=atoms-link--download-cta&viewMode=story                             | atoms/Link / Download CTA intent                      |
      | /iframe.html?id=atoms-link--external&viewMode=story                                 | atoms/Link / With external href                       |
      | /iframe.html?id=atoms-link--internal&viewMode=story                                 | atoms/Link / With internal href                       |
      | /iframe.html?id=atoms-link--social-link&viewMode=story                              | atoms/Link / Social Link intent                       |
      | /iframe.html?id=atoms-link--social-share-link&viewMode=story                        | atoms/Link / Social Share Link intent                 |
      | /iframe.html?id=atoms-loadingindicator--default&viewMode=story                      | atoms/LoadingIndicator / Default                      |
      | /iframe.html?id=atoms-loadingindicator--smaller&viewMode=story                      | atoms/LoadingIndicator / Smaller                      |
      | /iframe.html?id=atoms-logo--default&viewMode=story                                  | atoms/Logo / Default                                  |
      | /iframe.html?id=atoms-media-video--autoplay&viewMode=story                          | atoms/media/Video / Autoplay                          |
      | /iframe.html?id=atoms-media-video--default&viewMode=story                           | atoms/media/Video / Default                           |
      | /iframe.html?id=atoms-media-video--default-dark&viewMode=story                      | atoms/media/Video / Default Dark                      |
      | /iframe.html?id=atoms-media-video--looping-autoplay&viewMode=story                  | atoms/media/Video / Looping Autoplay                  |
      | /iframe.html?id=atoms-multi-select-multiselect--default&viewMode=story              | atoms/multi-select/MultiSelect / Default              |
      | /iframe.html?id=atoms-searchbutton--default&viewMode=story                          | atoms/SearchButton / Default                          |
      | /iframe.html?id=atoms-socialicon--default&viewMode=story                            | atoms/SocialIcon / Default                            |
      | /iframe.html?id=atoms-tooltip--default&viewMode=story                               | atoms/Tooltip / Default                               |
      | /iframe.html?id=atoms-typography-body--button&viewMode=story                        | atoms/typography/Body / Button                        |
      | /iframe.html?id=atoms-typography-body--caption&viewMode=story                       | atoms/typography/Body / Caption                       |
      | /iframe.html?id=atoms-typography-body--label&viewMode=story                         | atoms/typography/Body / Label                         |
      | /iframe.html?id=atoms-typography-body--large&viewMode=story                         | atoms/typography/Body / Large                         |
      | /iframe.html?id=atoms-typography-body--large-bold&viewMode=story                    | atoms/typography/Body / Large Bold                    |
      | /iframe.html?id=atoms-typography-body--large-responsive&viewMode=story              | atoms/typography/Body / Large Responsive              |
      | /iframe.html?id=atoms-typography-body--medium&viewMode=story                        | atoms/typography/Body / Medium                        |
      | /iframe.html?id=atoms-typography-body--medium-bold&viewMode=story                   | atoms/typography/Body / Medium Bold                   |
      | /iframe.html?id=atoms-typography-body--numbered-caption&viewMode=story              | atoms/typography/Body / Numbered Caption              |
      | /iframe.html?id=atoms-typography-body--small&viewMode=story                         | atoms/typography/Body / Small                         |
      | /iframe.html?id=atoms-typography-body--small-bold&viewMode=story                    | atoms/typography/Body / Small Bold                    |
      | /iframe.html?id=atoms-typography-heading--custom-element&viewMode=story             | atoms/typography/Heading / Custom HTML element        |
      | /iframe.html?id=atoms-typography-heading--five-xl&viewMode=story                    | atoms/typography/Heading / 5xl                        |
      | /iframe.html?id=atoms-typography-heading--four-xl&viewMode=story                    | atoms/typography/Heading / 4xl                        |
      | /iframe.html?id=atoms-typography-heading--large&viewMode=story                      | atoms/typography/Heading / lg                         |
      | /iframe.html?id=atoms-typography-heading--six-xl&viewMode=story                     | atoms/typography/Heading / 6xl                        |
      | /iframe.html?id=atoms-typography-heading--subheading&viewMode=story                 | atoms/typography/Heading / Subheading                 |
      | /iframe.html?id=atoms-typography-heading--three-xl&viewMode=story                   | atoms/typography/Heading / 3xl                        |
      | /iframe.html?id=atoms-typography-heading--two-xl&viewMode=story                     | atoms/typography/Heading / 2xl                        |
      | /iframe.html?id=molecules-banner--error&viewMode=story                              | molecules/Banner / Error                              |
      | /iframe.html?id=molecules-banner--info&viewMode=story                               | molecules/Banner / Info                               |
      | /iframe.html?id=molecules-banner--success&viewMode=story                            | molecules/Banner / Success                            |
      | /iframe.html?id=molecules-banner--warning&viewMode=story                            | molecules/Banner / Warning                            |
      | /iframe.html?id=molecules-breadcrumbs--default&viewMode=story                       | molecules/Breadcrumbs / Default                       |
      | /iframe.html?id=molecules-carousel--default&viewMode=story                          | molecules/Carousel / Default                          |
      | /iframe.html?id=molecules-carousel--single-item&viewMode=story                      | molecules/Carousel / Single Item                      |
      | /iframe.html?id=molecules-featuretile--column&viewMode=story                        | molecules/FeatureTile / Column                        |
      | /iframe.html?id=molecules-featuretile--stacked&viewMode=story                       | molecules/FeatureTile / Stacked                       |
      | /iframe.html?id=molecules-footernavigation--default&viewMode=story                  | molecules/FooterNavigation / Default                  |
      | /iframe.html?id=molecules-googlemap--clustering&viewMode=story                      | molecules/GoogleMap / Clustering                      |
      | /iframe.html?id=molecules-googlemap--default&viewMode=story                         | molecules/GoogleMap / Default                         |
      | /iframe.html?id=molecules-googlemap--lazy-loading&viewMode=story                    | molecules/GoogleMap / Lazy Loading                    |
      | /iframe.html?id=molecules-googlemap--without-locations&viewMode=story               | molecules/GoogleMap / Without Locations               |
      | /iframe.html?id=molecules-headernavigation--default&viewMode=story                  | molecules/HeaderNavigation / Default                  |
      | /iframe.html?id=molecules-languageselector--default&viewMode=story                  | molecules/LanguageSelector / Default                  |
      | /iframe.html?id=molecules-mapfilterlist--default&viewMode=story                     | molecules/MapFilterList / Default                     |
      | /iframe.html?id=molecules-mapfilterlist--with-all-locations-option&viewMode=story   | molecules/MapFilterList / With All Locations Option   |
      | /iframe.html?id=molecules-newslisting--default&viewMode=story                       | molecules/NewsListing / Default                       |
      | /iframe.html?id=molecules-paging--default&viewMode=story                            | molecules/Paging / Default                            |
      | /iframe.html?id=molecules-socialiconlist--default&viewMode=story                    | molecules/SocialIconList / Default                    |
      | /iframe.html?id=molecules-socialsharebuttons--default&viewMode=story                | molecules/SocialShareButtons / Default                |
      | /iframe.html?id=organisms-accordion--blue&viewMode=story                            | organisms/Accordion / Blue                            |
      | /iframe.html?id=organisms-accordion--white&viewMode=story                           | organisms/Accordion / White                           |
      | /iframe.html?id=organisms-accordion--without-title&viewMode=story                   | organisms/Accordion / Without Title                   |
      | /iframe.html?id=organisms-assetlibrary--default&viewMode=story                      | organisms/AssetLibrary / Default                      |
      | /iframe.html?id=organisms-contactdetails--default&viewMode=story                    | organisms/ContactDetails / Default                    |
      | /iframe.html?id=organisms-contactdetails--spanish&viewMode=story                    | organisms/ContactDetails / Spanish                    |
      | /iframe.html?id=organisms-features--columns&viewMode=story                          | organisms/Features / Columns                          |
      | /iframe.html?id=organisms-features--stacked&viewMode=story                          | organisms/Features / Stacked                          |
      | /iframe.html?id=organisms-footer--english&viewMode=story                            | organisms/Footer / English                            |
      | /iframe.html?id=organisms-footer--spanish&viewMode=story                            | organisms/Footer / Spanish                            |
      | /iframe.html?id=organisms-form-formcontainer--with-title&viewMode=story             | organisms/Form/FormContainer / With Title             |
      | /iframe.html?id=organisms-form-formcontainer--without-title&viewMode=story          | organisms/Form/FormContainer / Without Title          |
      | /iframe.html?id=organisms-form-forms-enquiryform--default&viewMode=story            | organisms/Form/Forms/EnquiryForm / Default            |
      | /iframe.html?id=organisms-form-forms-enquiryform--spanish&viewMode=story            | organisms/Form/Forms/EnquiryForm / Spanish            |
      | /iframe.html?id=organisms-genericembedcomponent--default&viewMode=story             | organisms/GenericEmbedComponent / Default             |
      | /iframe.html?id=organisms-header--default&viewMode=story                            | organisms/Header / Default                            |
      | /iframe.html?id=organisms-hero--horizontal-default&viewMode=story                   | organisms/Hero / Horizontal Default                   |
      | /iframe.html?id=organisms-hero--horizontal-image&viewMode=story                     | organisms/Hero / Horizontal Image                     |
      | /iframe.html?id=organisms-hero--horizontal-video&viewMode=story                     | organisms/Hero / Horizontal Video                     |
      | /iframe.html?id=organisms-hero--horizontal-video-autoplay&viewMode=story            | organisms/Hero / Horizontal Video Autoplay            |
      | /iframe.html?id=organisms-hero--horizontal-video-dark-play&viewMode=story           | organisms/Hero / Horizontal Video Dark Play           |
      | /iframe.html?id=organisms-hero--horizontal-video-looping-autoplay&viewMode=story    | organisms/Hero / Horizontal Video Looping Autoplay    |
      | /iframe.html?id=organisms-hero--horizontal-video-thumbnail-dark-play&viewMode=story | organisms/Hero / Horizontal Video Thumbnail Dark Play |
      | /iframe.html?id=organisms-hero--horizontal-video-with-thumbnail&viewMode=story      | organisms/Hero / Horizontal Video With Thumbnail      |
      | /iframe.html?id=organisms-hero--vertical-default&viewMode=story                     | organisms/Hero / Vertical Default                     |
      | /iframe.html?id=organisms-hero--vertical-image&viewMode=story                       | organisms/Hero / Vertical Image                       |
      | /iframe.html?id=organisms-hero--vertical-video&viewMode=story                       | organisms/Hero / Vertical Video                       |
      | /iframe.html?id=organisms-hero--vertical-video-autoplay&viewMode=story              | organisms/Hero / Vertical Video Autoplay              |
      | /iframe.html?id=organisms-hero--vertical-video-dark-play&viewMode=story             | organisms/Hero / Vertical Video Dark Play             |
      | /iframe.html?id=organisms-hero--vertical-video-looping-autoplay&viewMode=story      | organisms/Hero / Vertical Video Looping Autoplay      |
      | /iframe.html?id=organisms-hero--vertical-video-thumbnail-dark-play&viewMode=story   | organisms/Hero / Vertical Video Thumbnail Dark Play   |
      | /iframe.html?id=organisms-hero--vertical-video-with-thumbnail&viewMode=story        | organisms/Hero / Vertical Video With Thumbnail        |
      | /iframe.html?id=organisms-imagecarousel--default-with-caption&viewMode=story        | organisms/ImageCarousel / Default With Caption        |
      | /iframe.html?id=organisms-interactivemap--default&viewMode=story                    | organisms/InteractiveMap / Default                    |
      | /iframe.html?id=organisms-interactivemap--single-category&viewMode=story            | organisms/InteractiveMap / Single Category            |
      | /iframe.html?id=organisms-interactivemap--whole-world&viewMode=story                | organisms/InteractiveMap / Whole World                |
      | /iframe.html?id=organisms-interactivemap--with-all-locations-option&viewMode=story  | organisms/InteractiveMap / With All Locations Option  |
      | /iframe.html?id=organisms-newslettersubscription--success&viewMode=story            | organisms/NewsletterSubscription / Success            |
      | /iframe.html?id=organisms-notfound--full-example&viewMode=story                     | organisms/NotFound / Full example                     |
      | /iframe.html?id=organisms-notfound--without-image&viewMode=story                    | organisms/NotFound / Without image                    |
      | /iframe.html?id=organisms-notfound--without-image-or-menu&viewMode=story            | organisms/NotFound / Without image or menu            |
      | /iframe.html?id=organisms-notfound--without-menu&viewMode=story                     | organisms/NotFound / Without menu                     |
      | /iframe.html?id=organisms-relatedcontent--carousel&viewMode=story                   | organisms/RelatedContent / Carousel                   |
      | /iframe.html?id=organisms-relatedcontent--default&viewMode=story                    | organisms/RelatedContent / Default                    |
      | /iframe.html?id=organisms-richtextsection--without-image&viewMode=story             | organisms/RichTextSection / Without Image             |
      | /iframe.html?id=organisms-searchcomponents--error-state&viewMode=story              | organisms/SearchComponents / Error State              |
      | /iframe.html?id=organisms-searchcomponents--few-results&viewMode=story              | organisms/SearchComponents / Few Results              |
      | /iframe.html?id=organisms-searchcomponents--load-more-results&viewMode=story        | organisms/SearchComponents / Load More Results        |
      | /iframe.html?id=organisms-searchcomponents--no-results&viewMode=story               | organisms/SearchComponents / No Results               |
      | /iframe.html?id=organisms-searchcomponents--with-results&viewMode=story             | organisms/SearchComponents / With Results             |
      | /iframe.html?id=organisms-teamprofiles--default&viewMode=story                      | organisms/TeamProfiles / Default                      |
      | /iframe.html?id=organisms-teamprofiles--with-link&viewMode=story                    | organisms/TeamProfiles / With Link                    |
      | /iframe.html?id=templates-articlepage--default&viewMode=story                       | templates/ArticlePage / Default                       |
      | /iframe.html?id=templates-articlepage--with-related-content&viewMode=story          | templates/ArticlePage / With Related Content          |
      | /iframe.html?id=templates-articlepage--without-author&viewMode=story                | templates/ArticlePage / Without Author                |
      | /iframe.html?id=templates-articlepage--without-category&viewMode=story              | templates/ArticlePage / Without Category              |
      | /iframe.html?id=templates-layout--blocks&viewMode=story                             | templates/Layout / Simple block view                  |
      | /iframe.html?id=templates-layout--large-content&viewMode=story                      | templates/Layout / With large content                 |
      | /iframe.html?id=templates-layout--materialized&viewMode=story                       | templates/Layout / With materialized components       |
      | /iframe.html?id=templates-layout--three-column&viewMode=story                       | templates/Layout / Three Column                       |
      | /iframe.html?id=templates-newslandingpage--default&viewMode=story                   | templates/NewsLandingPage / Default                   |
      | /iframe.html?id=templates-newslandingpage--single-result&viewMode=story             | templates/NewsLandingPage / Single Result             |
      | /iframe.html?id=templates-newslandingpage--with-category-filter&viewMode=story      | templates/NewsLandingPage / With Category Filter      |
