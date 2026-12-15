import {
  Component,
  OnInit,
  OnDestroy,
  OnChanges,
  SimpleChanges,
  HostListener,
  ViewEncapsulation,
  ChangeDetectorRef,
  Input,
  Output,
  EventEmitter,
  ElementRef,
  ViewChild
} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import {
  Category,
  ProductService,
  Product,
  User,
  LoaderService,
  CartService
} from 'kng2-core';
import { Subscription } from 'rxjs';
import { i18n, KngNavigationStateService } from '../common';
import { ensureProduct } from '../shared/kng-ui-bottom-actions/search-product.util';

export type ProductSwipeHeaderVariant = 'light' | 'strong';
export type ProductSwipeOrderBy = 'category' | 'date' | 'featured';

@Component({
  selector: 'kng-product-swipe',
  templateUrl: './product-swipe.component.html',
  styleUrls: ['./product-swipe.component.scss'],
  encapsulation: ViewEncapsulation.None,
  //changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProductSwipeComponent implements OnInit, OnChanges, OnDestroy {
  @ViewChild('scrollEl') $scrollEl: ElementRef<HTMLElement>;

  bgStyle = '/-/resize/200x/';
  private _products: Product[] = [];
  private themeSource: Product[] = [];
  private visibleCount = 0;
  private loadSub: Subscription;

  @Input() user: User;
  @Input() hub: string;
  @Input() limit: number;
  @Input() config: any;
  @Input() mailchimp: boolean;
  @Input() discount: boolean;
  @Input() pinned: boolean;
  @Input() boost: boolean;
  @Input() theme: Category;
  @Input() themes: Category[] = [];
  @Input() headerVariant: ProductSwipeHeaderVariant;
  @Input() eyebrow: string;
  @Input() description: string;
  @Input() orderBy: ProductSwipeOrderBy = 'category';

  @Output() themeSelect = new EventEmitter<Category>();

  @Input() set products(products: Product[]) {
    this._products = products || [];
    this.syncVisibility();
  }

  @Input() set autoload(_any: any) {
    this.loadProducts();
  }

  hideIfEmpty: boolean;
  options: any = {
    available: true,
    status: true,
    when: true,
    limit: 14
  };

  i18n: any = {
    fr: {
      action_favorites: 'Tous les produits populaires',
      action_discount: 'Toutes les offres du moment',
      action_pinned: 'Tous les épinglés',
      action_theme: 'Tout voir sur',
      eyebrow_theme: 'Sélection de saison',
      explore_also: 'Explorer aussi',
      title_discount: 'Les offres du moment %',
      title_mailchimp: 'Les plus prisés `ღ´',
      title_select: 'Les plus prisés',
      title_pinned: '📌Les épinglés',
      title_boost: 'À table!'
    },
    en: {
      action_favorites: 'All most popular',
      action_discount: 'All current offers',
      action_pinned: 'All pinned',
      action_theme: 'See all in',
      eyebrow_theme: 'Seasonal selection',
      explore_also: 'Also explore',
      title_discount: 'Current offers %',
      title_mailchimp: 'Best sellers `ღ´',
      title_select: 'Best sellers',
      title_pinned: '📌 Pinned',
      title_boost: 'Let’s eat!'
    }
  };

  constructor(
    private $elem: ElementRef<HTMLElement>,
    private $i18n: i18n,
    private $navigation: KngNavigationStateService,
    private $product: ProductService,
    private $cdr: ChangeDetectorRef,
    private $loader: LoaderService,
    private $cart: CartService,
    private $router: Router,
    private $route: ActivatedRoute
  ) {
    const { config } = this.$loader.getLatestCoreData();
    this.config = config;
    this.limit = 10;
    this.products = [];
  }

  get locale(): string {
    return this.i18n[this.$i18n.locale] ? this.$i18n.locale : 'fr';
  }

  get isThemeMode(): boolean {
    return !!this.theme;
  }

  get forcedPrimary(): string | null {
    const theme: any = this.theme;
    const color = theme && (theme.color || (theme.frontend && theme.frontend.color));
    const value = String(color || '').trim();
    return value || null;
  }

  get isStrongHeader(): boolean {
    if (this.headerVariant) {
      return this.headerVariant === 'strong';
    }
    return this.isThemeMode;
  }

  get isLightHeader(): boolean {
    return !this.isStrongHeader;
  }

  get eyebrowLabel(): string {
    if (this.eyebrow) {
      return this.eyebrow;
    }
    return this.theme ? this.i18n[this.locale].eyebrow_theme : '';
  }

  private pinnedText(field: 'title' | 'subtitle'): string {
    const { config } = this.$loader.getLatestCoreData();
    const pageOptions: any = config && config.shared && config.shared.hub && config.shared.hub.pageOptions;
    if (!pageOptions) {
      return '';
    }
    const home = pageOptions.home;
    const current = home && home.pinned && typeof home.pinned === 'object' ? home.pinned : null;
    const legacy = pageOptions.pinned && typeof pageOptions.pinned === 'object' ? pageOptions.pinned : null;
    return this.localizedPinned(current && current[field]) || this.localizedPinned(legacy && legacy[field]);
  }

  private localizedPinned(value: any): string {
    if (!value) {
      return '';
    }
    if (typeof value === 'string') {
      return value.trim();
    }
    if (typeof value !== 'object') {
      return '';
    }
    return String(value[this.locale] || value.fr || '').trim();
  }

  get descriptionText(): string {
    if (this.boost) {
      const subtitle = this.pinnedText('subtitle');
      if (subtitle) {
        return subtitle;
      }
    }
    const text = this.description || (this.theme && this.theme.description) || '';
    return String(text).replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
  }

  get exploreLabel(): string {
    return this.i18n[this.locale].explore_also;
  }

  get otherThemes(): Category[] {
    if (!Array.isArray(this.themes) || !this.themes.length) {
      return [];
    }
    const currentKey = this.theme ? (this.theme.slug || this.theme.name) : '';
    return this.themes
      .filter((c: any) =>
        c &&
        c.type === 'theme' &&
        c.active !== false &&
        c.home !== false &&
        (c.slug || c.name) !== currentKey
      )
      .sort((a, b) => (a.weight || 0) - (b.weight || 0));
  }

  get action(): string {
    if (this.theme) {
      return this.theme.name;
    }
    if (this.mailchimp) {
      return 'favoris';
    }
    if (this.discount) {
      return 'discount';
    }
    if (this.pinned) {
      return 'pinned';
    }
    if (this.boost) {
      return 'boost';
    }
    return 'popular';
  }

  get actionLabel(): string {
    if (this.theme) {
      return `${this.i18n[this.locale].action_theme} ${this.theme.name}`;
    }
    if (this.discount) {
      return this.i18n[this.locale].action_discount;
    }
    if (this.pinned) {
      return this.i18n[this.locale].action_pinned;
    }
    if (this.boost) {
      return this.i18n[this.locale].action_boost || '';
    }
    return this.i18n[this.locale].action_favorites;
  }

  get showAction(): boolean {
    return !this.boost && !!this.actionLabel && this.products.length > 0;
  }

  get products(): Product[] {
    return this._products;
  }

  get firstProduct(): Product {
    return this._products[0];
  }

  get title(): string {
    if (this.theme) {
      return this.theme.name;
    }
    if (this.mailchimp) {
      return this.i18n[this.locale].title_mailchimp;
    }
    if (this.discount) {
      return this.i18n[this.locale].title_discount;
    }
    if (this.pinned) {
      return this.i18n[this.locale].title_pinned;
    }
    if (this.boost) {
      return this.pinnedText('title') || this.i18n[this.locale].title_boost;
    }
    return this.i18n[this.locale].title_select;
  }

  ngOnDestroy() {
    if (this.loadSub) {
      this.loadSub.unsubscribe();
    }
  }

  ngOnInit() {
  }

  ngOnChanges(changes: SimpleChanges) {
    const themeChanged = !!changes.theme && !changes.theme.firstChange;
    if (themeChanged) {
      this.loadProducts();
      return;
    }
    // themes / headerVariant / eyebrow are recreated by the home template on each
    // check; reloading on those would refetch in a loop. Source inputs still load
    // once, including the first theme bind.
    const reloadKeys = ['hub', 'boost', 'discount', 'pinned', 'mailchimp', 'limit', 'config'];
    const sourceChanged = Object.keys(changes).some((key) => reloadKeys.indexOf(key) !== -1);
    if (sourceChanged || (changes.theme && changes.theme.firstChange)) {
      this.loadProducts();
    }
  }

  doSearch(link: string) {
    if (!link) {
      return;
    }
    if (this.theme && link === this.theme.name) {
      this.openTheme(this.theme);
      return;
    }
    this.$navigation.searchAction(link);
  }

  onSelectOtherTheme(other: Category) {
    if (!other) {
      return;
    }
    if (this.themeSelect.observers.length > 0) {
      this.themeSelect.emit(other);
      return;
    }
    this.openTheme(other);
  }

  trackBySku(_index: number, item: Product) {
    return item && item.sku;
  }

  trackByTheme(_index: number, item: Category) {
    return (item && (item.slug || item.name)) || _index;
  }

  private resolveDivider(): number {
    const width = typeof window !== 'undefined' ? window.innerWidth : 1200;
    if (this.isThemeMode) {
      if (width < 600) {
        return 4;
      }
      if (width < 900) {
        return 4;
      }
      return 6;
    }
    return this.$navigation.isMobile() ? 8 : 14;
  }

  @HostListener('window:resize')
  onViewportResize() {
    if (!this.isThemeMode || !this.themeSource.length) {
      return;
    }
    const divider = this.resolveDivider();
    if (divider === this.visibleCount) {
      return;
    }
    this.publishThemeProducts();
  }

  loadProducts(_force?: any) {
    if (this.loadSub) {
      this.loadSub.unsubscribe();
    }

    const divider = this.resolveDivider();
    const shippingDay = this.$cart.getCurrentShippingDay();
    const when = shippingDay && shippingDay.toISOString ? shippingDay.toISOString() : undefined;

    if (this.theme) {
      // Le titre change tout de suite : on retire les cartes du thème précédent
      // sans masquer l'en-tête ni les autres thèmes.
      this.themeSource = [];
      this.visibleCount = 0;
      this.hideIfEmpty = false;
      this.products = [];
      this.$elem.nativeElement.classList.remove('hide');

      const selectOptions: any = {
        available: true,
        status: true,
        theme: this.theme.slug || this.theme.name
      };
      if (when) {
        selectOptions.when = when;
      }
      if (this.hub) {
        selectOptions.hub = this.hub;
      }
      this.loadSub = this.$product.select(selectOptions).subscribe((raw: any) => {
        const list = (Array.isArray(raw) ? raw : [])
          .map((item) => ensureProduct(item, Product))
          .filter((item) => item && item.sku);
        // L'API renvoie déjà les phares en premier. On garde cet ordre pour la coupe,
        // puis on trie seulement les cartes visibles.
        this.themeSource = list;
        this.hideIfEmpty = list.length < 1;
        this.publishThemeProducts();
        this.$cdr.markForCheck();
      }, () => {
        this.themeSource = [];
        this.hideIfEmpty = true;
        this.products = [];
        this.$cdr.markForCheck();
      });
      return;
    }

    const selectOptions: any = {
      available: true,
      status: true,
      limit: this.options.limit || 14,
      swipe: true
    };
    if (when) {
      selectOptions.when = when;
    }
    if (this.hub) {
      selectOptions.hub = this.hub;
    }

    if (this.mailchimp && this.config && this.config.shared && this.config.shared.mailchimp) {
      const mailchimp = this.config.shared.mailchimp[this.hub] || [];
      if (mailchimp.length) {
        selectOptions.skus = mailchimp.map((media) => media.sku).filter((sku) => !!sku);
      }
    } else if (this.discount) {
      selectOptions.discount = true;
      selectOptions.popular = false;
    } else if (this.pinned) {
      selectOptions.pinned = true;
    } else if (this.boost) {
      selectOptions.boost = true;
    } else {
      selectOptions.popular = true;
    }

    this.options = selectOptions;
    this.loadSub = this.$product.select(selectOptions).subscribe((products: Product[]) => {
      const list = Array.isArray(products) ? products : [];
      this.hideIfEmpty = list.length < 4;
      this.products = list.slice().sort(this.sortByDate).slice(0, divider);
      this.$cdr.markForCheck();
    });
  }

  private publishThemeProducts() {
    this.visibleCount = this.resolveDivider();
    const visible = this.themeSource.slice(0, this.visibleCount);
    this.products = this.applyProductOrder(visible);
  }

  private syncVisibility() {
    const native = this.$elem.nativeElement;
    if (this.isThemeMode) {
      native.classList.remove('hide');
      return;
    }
    if (!this._products.length || this.hideIfEmpty) {
      native.classList.add('hide');
    } else {
      native.classList.remove('hide');
    }
  }

  private openTheme(theme: Category) {
    const store = this.hub || this.$navigation.store;
    const slug = theme && theme.slug;
    if (!store || !slug) {
      this.$navigation.searchAction(theme && theme.name);
      return;
    }
    // Route réelle du catalogue : /store/:store/home/theme/:slug.
    // products/thematic correspondrait à la fiche produit products/:sku/:title.
    this.$router.navigate(['/store', store, 'home', 'theme', slug]);
  }

  private applyProductOrder(list: Product[]): Product[] {
    if (this.orderBy === 'featured') {
      return list;
    }
    if (this.orderBy === 'date') {
      return list.slice().sort(this.sortByDate);
    }
    const weights = this.categoryWeights();
    return list
      .map((product, index) => ({ product, index }))
      .sort((a, b) => this.compareByCategoryOrder(a.product, b.product, weights) || (a.index - b.index))
      .map((entry) => entry.product);
  }

  private compareByCategoryOrder(
    a: Product,
    b: Product,
    weights: { [key: string]: { weight: number, children: { [key: string]: number } } }
  ): number {
    const catWeightA = this.categoryWeight(a, weights);
    const catWeightB = this.categoryWeight(b, weights);
    if (catWeightA !== catWeightB) {
      return catWeightA - catWeightB;
    }

    const belongWeightA = this.belongWeight(a, weights);
    const belongWeightB = this.belongWeight(b, weights);
    if (belongWeightA !== belongWeightB) {
      return belongWeightA - belongWeightB;
    }

    return 0;
  }

  private categoryWeight(product: Product, weights: { [key: string]: { weight: number, children: { [key: string]: number } } }): number {
    const category: any = product && product.categories;
    const indexed = this.indexedCategory(category, weights);
    if (indexed) {
      return indexed.weight;
    }
    return category && typeof category.weight === 'number' ? category.weight : Number.MAX_SAFE_INTEGER;
  }

  private belongWeight(product: Product, weights: { [key: string]: { weight: number, children: { [key: string]: number } } }): number {
    const category: any = product && product.categories;
    const belong: any = product && (product as any).belong;
    const indexed = this.indexedCategory(category, weights);
    const belongKey = belong && (belong.slug || belong.name);
    if (indexed && belongKey && typeof indexed.children[belongKey] === 'number') {
      return indexed.children[belongKey];
    }
    return belong && typeof belong.weight === 'number' ? belong.weight : Number.MAX_SAFE_INTEGER;
  }

  private indexedCategory(category: any, weights: { [key: string]: { weight: number, children: { [key: string]: number } } }) {
    if (!category) {
      return null;
    }
    return weights[category.slug] || weights[category.name] || null;
  }

  private categoryWeights(): { [key: string]: { weight: number, children: { [key: string]: number } } } {
    const index: { [key: string]: { weight: number, children: { [key: string]: number } } } = {};
    this.catalogCategories().forEach((category: any) => {
      if (!category) {
        return;
      }
      const children: { [key: string]: number } = {};
      (category.child || []).forEach((child: any) => {
        if (!child) {
          return;
        }
        const weight = typeof child.weight === 'number' ? child.weight : Number.MAX_SAFE_INTEGER;
        if (child.slug) {
          children[child.slug] = weight;
        }
        if (child.name) {
          children[child.name] = weight;
        }
      });
      const entry = {
        weight: typeof category.weight === 'number' ? category.weight : Number.MAX_SAFE_INTEGER,
        children
      };
      if (category.slug) {
        index[category.slug] = entry;
      }
      if (category.name) {
        index[category.name] = entry;
      }
    });
    return index;
  }

  private catalogCategories(): any[] {
    let route = this.$route && this.$route.snapshot;
    while (route) {
      const loader = route.data && route.data.loader;
      const categories = this.categoriesInLoader(loader);
      if (categories.length) {
        return categories;
      }
      route = route.parent;
    }
    const cached = this.$loader.getLatestCoreData();
    return (cached && cached.categories) || [];
  }

  private categoriesInLoader(loader: any): any[] {
    if (!Array.isArray(loader)) {
      return [];
    }
    for (let i = 0; i < loader.length; i++) {
      const entry = loader[i];
      if (Array.isArray(entry) && entry.some((item) => item && (item.type === 'Category' || item.type === 'theme'))) {
        return entry;
      }
    }
    // Forme documentée du resolve : [config, user, categories, shops, orders].
    return Array.isArray(loader[2]) ? loader[2] : [];
  }

  sortByDate(a: any, b: any) {
    return (b.updated || 0) - (a.updated || 0);
  }
}
