import type { Schema, Struct } from '@strapi/strapi';

export interface CheksChecks extends Struct.ComponentSchema {
  collectionName: 'components_cheks_checks';
  info: {
    displayName: 'Checks';
  };
  attributes: {
    icon_link: Schema.Attribute.String;
    title: Schema.Attribute.Text;
  };
}

export interface DownloadDownload extends Struct.ComponentSchema {
  collectionName: 'components_download_downloads';
  info: {
    displayName: 'Download';
  };
  attributes: {
    app_store_link: Schema.Attribute.Text;
    download_checks: Schema.Attribute.Component<'cheks.checks', true>;
    Download_Description: Schema.Attribute.Text;
    download_img_url: Schema.Attribute.Text;
    Download_title: Schema.Attribute.Text;
    play_store_link: Schema.Attribute.Text;
  };
}

export interface EvCardsEvCards extends Struct.ComponentSchema {
  collectionName: 'components_ev_cards_ev_cards';
  info: {
    displayName: 'EVCards';
  };
  attributes: {
    description: Schema.Attribute.Text;
    icon_link: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface ExploreCarCardExploreCarCard extends Struct.ComponentSchema {
  collectionName: 'components_explore_car_card_explore_car_cards';
  info: {
    displayName: 'Explore_Car_Card';
  };
  attributes: {
    category: Schema.Attribute.String;
    featuers: Schema.Attribute.Text;
    fuelType: Schema.Attribute.String;
    history: Schema.Attribute.Text;
    imageUrl: Schema.Attribute.Text;
    makeModel: Schema.Attribute.String;
    mileage: Schema.Attribute.Integer;
    price: Schema.Attribute.Integer;
    seating: Schema.Attribute.Integer;
    transmission: Schema.Attribute.String;
    version: Schema.Attribute.String;
  };
}

export interface FaqsFaqs extends Struct.ComponentSchema {
  collectionName: 'components_faqs_faqs';
  info: {
    displayName: 'FAQS';
  };
  attributes: {
    detail: Schema.Attribute.Text;
    topic: Schema.Attribute.Text;
  };
}

export interface FeaturedCarsCardFeaturedCarsCard
  extends Struct.ComponentSchema {
  collectionName: 'components_featured_cars_card_featured_cars_cards';
  info: {
    displayName: 'FeaturedCarsCard';
  };
  attributes: {
    bodyStyle: Schema.Attribute.String;
    currentPrice: Schema.Attribute.Integer;
    fullTitle: Schema.Attribute.Text;
    imageUrl: Schema.Attribute.Text;
    originalPrice: Schema.Attribute.Integer;
    primaryModel: Schema.Attribute.Text;
    transmission: Schema.Attribute.String;
    year: Schema.Attribute.Integer;
  };
}

export interface HeroHero extends Struct.ComponentSchema {
  collectionName: 'components_hero_heroes';
  info: {
    displayName: 'Hero';
    icon: 'alien';
  };
  attributes: {
    description: Schema.Attribute.Text;
    imageUrl: Schema.Attribute.Text;
    primaryButtonLink: Schema.Attribute.Text;
    primaryButtonText: Schema.Attribute.String;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface ImageImage extends Struct.ComponentSchema {
  collectionName: 'components_image_images';
  info: {
    displayName: 'Image';
  };
  attributes: {
    height: Schema.Attribute.Integer;
    Partner_logo_Url: Schema.Attribute.Text;
    width: Schema.Attribute.Integer;
  };
}

export interface RentCarCardsRentCarCards extends Struct.ComponentSchema {
  collectionName: 'components_rent_car_cards_rent_car_cards';
  info: {
    displayName: 'Rent_Car_Cards';
  };
  attributes: {
    category: Schema.Attribute.String;
    dailyRate: Schema.Attribute.BigInteger;
    detailsLink: Schema.Attribute.Text;
    distanceLimit: Schema.Attribute.String;
    fuelType: Schema.Attribute.String;
    imageUrl: Schema.Attribute.Text;
    isAvailable: Schema.Attribute.Boolean;
    makeModel: Schema.Attribute.Text;
    minRentalDays: Schema.Attribute.BigInteger;
    rateCurrency: Schema.Attribute.String;
    seating: Schema.Attribute.Integer;
    transmission: Schema.Attribute.String;
  };
}

export interface TeamTeam extends Struct.ComponentSchema {
  collectionName: 'components_team_teams';
  info: {
    displayName: 'Team';
  };
  attributes: {
    email: Schema.Attribute.Email;
    img_url: Schema.Attribute.Text;
    Name: Schema.Attribute.String;
    phone_number: Schema.Attribute.BigInteger;
    Role: Schema.Attribute.String;
  };
}

export interface WhatprovidesWhatProvides extends Struct.ComponentSchema {
  collectionName: 'components_whatprovides_what_provides';
  info: {
    displayName: 'WhatProvides';
  };
  attributes: {
    bottom_description: Schema.Attribute.Text;
    ceo_img_url: Schema.Attribute.Text;
    ceo_name: Schema.Attribute.String;
    ceo_role: Schema.Attribute.String;
    cta_btn_title: Schema.Attribute.String;
    img_url: Schema.Attribute.Text;
    provides_checks: Schema.Attribute.Component<'cheks.checks', true>;
    title: Schema.Attribute.Text;
    top_description: Schema.Attribute.Text;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'cheks.checks': CheksChecks;
      'download.download': DownloadDownload;
      'ev-cards.ev-cards': EvCardsEvCards;
      'explore-car-card.explore-car-card': ExploreCarCardExploreCarCard;
      'faqs.faqs': FaqsFaqs;
      'featured-cars-card.featured-cars-card': FeaturedCarsCardFeaturedCarsCard;
      'hero.hero': HeroHero;
      'image.image': ImageImage;
      'rent-car-cards.rent-car-cards': RentCarCardsRentCarCards;
      'team.team': TeamTeam;
      'whatprovides.what-provides': WhatprovidesWhatProvides;
    }
  }
}
