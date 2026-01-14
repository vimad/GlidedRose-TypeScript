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
      if (this.quality < 50) {
        this.quality = this.quality + 1
      }
      this.sellIn = this.sellIn - 1;

      if (this.quality < 50) {
        this.quality = this.quality + 1
      }
    } else if (this.name === 'Sulfuras, Hand of Ragnaros') {

    } else if (this.name === 'Backstage passes to a TAFKAL80ETC concert') {
      if (this.quality < 50) {
        this.quality = this.quality + 1
        if (this.sellIn < 11) {
          if (this.quality < 50) {
            this.quality = this.quality + 1
          }
        }
        if (this.sellIn < 6) {
          if (this.quality < 50) {
            this.quality = this.quality + 1
          }
        }
      }

      this.sellIn = this.sellIn - 1;

      if (this.sellIn < 0) {
        this.quality = this.quality - this.quality
      }
    } else {
      if (this.quality > 0) {
        this.quality = this.quality - 1
      }

      this.sellIn = this.sellIn - 1;

      if (this.sellIn < 0) {
        if (this.quality > 0) {
          this.quality = this.quality - 1
        }
      }
    }
  }
}
