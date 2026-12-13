import {
  Component,
  OnInit,
  OnDestroy,
  OnChanges,
  SimpleChanges,
  ViewEncapsulation,
  ChangeDetectorRef,
  Input,
  Output,
  EventEmitter,
  ElementRef,
  ViewChild
} from '@angular/core';
import { Router } from '@angular/router';

import {
  CalendarService,
  CartAction,
  Category,
  ProductService,
  Product,
  User,
  LoaderService,
  CartService
} from 'kng2-core';
import { Subscription, SubscriptionLike } from 'rxjs';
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
  private loadSub: Subscription;
  private shippingSub: SubscriptionLike;
  private sessionSub: SubscriptionLike;
  private loadedThemeKey = '';
  private loadedQuery = '';
  private pendingQuery = '';
  private retryPending = false;
  private sessionKey = '';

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
    const native: HTMLElement = this.$elem.nativeElement;
    this._products = products || [];
    // A theme comes from the category list. An empty product response must
    // not remove the seasonal block from the home.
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
    private $calendar: CalendarService,
    private $router: Router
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
    const pageOptions = config && config.shared && config.shared.hub && config.shared.hub.pageOptions;
    if (!pageOptions) {
      return '';
    }
    const home = pageOptions.home;
    const current = home && home.pinned && typeof home.pinned === 'object' ? home.pinned : null;
    // Hubs saved before home.pinned keep the copy on pageOptions.pinned.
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
    return text.trim();
  }

  get exploreLabel(): string {
    return this.i18n[this.locale].explore_also;
  }

  get otherThemes(): Category[] {
    if (!Array.isArray(this.themes) || !this.themes.length) {
      return [];
    }
    const currentKey = this.theme ? (this.theme.slug || this.theme.name) : '';
    // The parent already chose this list, including the fallback when no
    // theme is flagged for the home. Filtering home again hides every pill.
    return this.themes
      .filter((c: any) =>
        c &&
        c.type === 'theme' &&
        c.active !== false &&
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
    return !this.boost && !!this.actionLabel;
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
    if (this.shippingSub) {
      this.shippingSub.unsubscribe();
    }
    if (this.sessionSub) {
      this.sessionSub.unsubscribe();
    }
  }

  ngOnInit() {
    // The cart stores the day during init and emits CART_LOADED, not
    // CART_SHIPPING. The calendar emits CART_SHIPPING later.
    this.shippingSub = this.$cart.subscribe((state) => {
      if (!state) {
        return;
      }
      if (state.action !== CartAction.CART_SHIPPING && state.action !== CartAction.CART_LOADED) {
        return;
      }
      this.loadProducts();
    });
    // Home mutates the same user object, so the input reference does not change.
    this.sessionSub = this.$loader.update().subscribe((emit: any) => {
      if (!emit || !emit.user) {
        return;
      }
      const next = this.sessionFrom(emit.user);
      if (next === this.sessionKey) {
        return;
      }
      this.sessionKey = next;
      this.loadedQuery = '';
      this.loadProducts();
    });
  }

  ngOnChanges(changes: SimpleChanges) {
    if (this.isThemeMode) {
      this.$elem.nativeElement.classList.remove('hide');
    }
    // themes, header and copy are display-only. homeThemes returns a new
    // array on every check, so reloading on any input refetches forever.
    const queryKeys = ['theme', 'hub', 'boost', 'mailchimp', 'discount', 'pinned', 'limit', 'orderBy', 'config'];
    if (queryKeys.some((key) => !!changes[key])) {
      this.loadProducts();
    }
  }

  doSearch(link: string) {
    if (!link) {
      return;
    }
    if (this.theme && this.theme.slug && (link === this.theme.name || link === this.theme.slug)) {
      const store = this.hub || this.$navigation.store;
      if (store) {
        this.$router.navigate(['/store', store, 'home', 'category', this.theme.slug]);
        return;
      }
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
    this.doSearch(other.name);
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

  private resolveShippingDay(): Date | null {
    const fromCart = this.$cart.getCurrentShippingDay();
    if (this.isUsableDay(fromCart)) {
      return fromCart;
    }
    const hub = this.config && this.config.shared && this.config.shared.hub;
    const fromCalendar = this.$calendar.nextShippingDay(hub, this.user);
    return this.isUsableDay(fromCalendar) ? fromCalendar : null;
  }

  private isUsableDay(day: Date): boolean {
    return !!day && !isNaN(day.getTime());
  }

  private sessionFrom(user: User): string {
    if (!user || typeof user.isAuthenticated !== 'function' || !user.isAuthenticated()) {
      return 'anon';
    }
    return 'user:' + (user.id == null ? '' : user.id);
  }

  private finishLoad(query: string) {
    this.loadedQuery = query;
    this.pendingQuery = '';
    this.retryPending = false;
  }

  private failLoad() {
    const retry = this.retryPending;
    this.retryPending = false;
    this.pendingQuery = '';
    this.loadedQuery = '';
    if (retry) {
      this.loadProducts();
      return;
    }
    this._products = [];
    if (this.isThemeMode) {
      // The pills and see-all live in this block. Hiding the host removes
      // the way back to a theme that already loaded.
      this.$elem.nativeElement.classList.remove('hide');
    } else {
      this.hideIfEmpty = true;
      this.products = [];
    }
    this.$cdr.markForCheck();
  }

  loadProducts(_force?: any) {
    const shippingDay = this.resolveShippingDay();
    if (!shippingDay) {
      if (this.isThemeMode) {
        this.$elem.nativeElement.classList.remove('hide');
      }
      return;
    }
    const when = shippingDay.toISOString();
    const themeKey = this.theme ? (this.theme.slug || this.theme.name || '') : '';
    const mode = this.mailchimp ? 'mail' : this.discount ? 'discount' : this.pinned ? 'pinned' : this.boost ? 'boost' : 'popular';
    if (!this.sessionKey) {
      this.sessionKey = this.sessionFrom(this.user);
    }
    const query = [when, themeKey, this.hub || '', this.orderBy || '', mode, this.sessionKey].join('|');
    if (query === this.loadedQuery) {
      return;
    }
    if (query === this.pendingQuery) {
      this.retryPending = true;
      return;
    }
    this.pendingQuery = query;
    this.retryPending = false;

    if (this.loadSub) {
      this.loadSub.unsubscribe();
    }

    const divider = this.resolveDivider();

    if (this.theme) {
      const nextKey = this.theme.slug || this.theme.name || '';
      if (nextKey !== this.loadedThemeKey) {
        this.loadedThemeKey = nextKey;
        // Keep the header. The products setter would hide the whole block.
        this._products = [];
        this.$cdr.markForCheck();
      }
      // Same corpus as the theme page: slug order (section, pinned, rank),
      // not a keyword ranking of the theme name.
      const themeOptions: any = {
        available: true,
        status: true,
        when,
        reload: this.sessionKey === 'anon' ? 0 : 1
      };
      if (this.hub) {
        themeOptions.hub = this.hub;
      }
      const themeSlug = this.theme.slug || this.theme.name;
      this.loadSub = this.$product.findByCategory(themeSlug, themeOptions).subscribe((raw: any) => {
        if (!Array.isArray(raw)) {
          this.failLoad();
          return;
        }
        const list = raw
          .map((item) => ensureProduct(item, Product))
          .filter((item) => item && item.sku);
        this.hideIfEmpty = list.length < 1;
        // L'API renvoie déjà les produits phares en premier ; on coupe au rang visible
        // puis on ordonne par catégorie et sous-catégorie.
        const visible = list.slice(0, divider);
        this.products = this.applyProductOrder(visible);
        this.finishLoad(query);
        this.$cdr.markForCheck();
      }, () => {
        this.failLoad();
      });
      return;
    }

    const selectOptions: any = {
      available: true,
      status: true,
      when,
      limit: this.options.limit || 14,
      swipe: true,
      reload: this.sessionKey === 'anon' ? 0 : 1
    };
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
      const ordered = this.orderBy === 'date'
        ? list.slice().sort(this.sortByDate)
        : list.slice();
      const visible = ordered.slice(0, divider);
      this.products = this.orderBy === 'category'
        ? this.applyProductOrder(visible)
        : visible;
      this.finishLoad(query);
      this.$cdr.markForCheck();
    }, () => {
      this.failLoad();
    });
  }

  private applyProductOrder(list: Product[]): Product[] {
    if (this.orderBy === 'featured') {
      return list;
    }
    if (this.orderBy === 'date') {
      return list.slice().sort(this.sortByDate);
    }
    return list
      .map((product, index) => ({ product, index }))
      .sort((a, b) => this.compareByCategoryOrder(a.product, b.product) || (a.index - b.index))
      .map((entry) => entry.product);
  }

  private compareByCategoryOrder(a: Product, b: Product): number {
    const catWeightA = a && a.categories && typeof a.categories.weight === 'number' ? a.categories.weight : Number.MAX_SAFE_INTEGER;
    const catWeightB = b && b.categories && typeof b.categories.weight === 'number' ? b.categories.weight : Number.MAX_SAFE_INTEGER;
    if (catWeightA !== catWeightB) {
      return catWeightA - catWeightB;
    }

    const belongWeightA = a && a.belong && typeof a.belong.weight === 'number' ? a.belong.weight : Number.MAX_SAFE_INTEGER;
    const belongWeightB = b && b.belong && typeof b.belong.weight === 'number' ? b.belong.weight : Number.MAX_SAFE_INTEGER;
    if (belongWeightA !== belongWeightB) {
      return belongWeightA - belongWeightB;
    }

    return 0;
  }

  sortByDate(a: any, b: any) {
    return (b.updated || 0) - (a.updated || 0);
  }
}
