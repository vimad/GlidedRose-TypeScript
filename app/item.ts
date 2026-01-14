const QUALITY_LIMIT = 50;
const GOOD_CONDITION = 11;
const EXCELLENT_CONDITION = 6;

export class Item {
  name: string;
  sellIn: number;
  quality: number;

  constructor(name, sellIn, quality) {
    this.name = name;
    this.sellIn = sellIn;
    this.quality = quality;
  }

  public updateQuality() {
    if (this.name === 'Aged Brie') {
      this.incrementQualityIfBelowThreshold();
      this.decrementSellIn();
      this.incrementQualityIfBelowThreshold();
    } else if (this.name === 'Sulfuras, Hand of Ragnaros') {

    } else if (this.name === 'Backstage passes to a TAFKAL80ETC concert') {
      this.increaseQualityConsideringCondition();
      this.decrementSellIn();
      this.resetQualityIfExpired();
    } else {
      this.decrementQualityIfPossible();
      this.decrementSellIn();
      this.decrementQualityIfExpired();
    }
  }

  private decrementQualityIfExpired() {
    if (this.isExpired()) {
      this.decrementQualityIfPossible();
    }
  }

  private increaseQualityConsideringCondition() {
    if (this.isQualityBelowThreshold()) {
      this.incrementQuality();
      this.incrementQualityBasedOnCondition();
    }
  }

  private incrementQualityBasedOnCondition() {
    if (this.isInGoodCondition()) {
      this.incrementQualityIfBelowThreshold()
    }
    if (this.isInExcellentCondition()) {
      this.incrementQualityIfBelowThreshold()
    }
  }

  private isInExcellentCondition() {
    return this.sellIn < EXCELLENT_CONDITION;
  }

  private isInGoodCondition() {
    return this.sellIn < GOOD_CONDITION;
  }

  private isExpired() {
    return this.sellIn < 0;
  }

  private decrementSellIn() {
    this.sellIn = this.sellIn - 1;
  }

  private resetQualityIfExpired() {
    if (this.isExpired()) {
      this.quality = 0
    }
  }

  private incrementQualityIfBelowThreshold() {
    if (this.isQualityBelowThreshold()) {
      this.incrementQuality();
    }
  }

  private incrementQuality() {
    this.quality = this.quality + 1
  }

  private isQualityBelowThreshold() {
    return this.quality < QUALITY_LIMIT;
  }

  private decrementQualityIfPossible() {
    if (this.isQualityAboveZero()) {
      this.quality = this.quality - 1
    }
  }

  private isQualityAboveZero() {
    return this.quality > 0;
  }
}
