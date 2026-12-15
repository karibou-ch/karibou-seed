import { Component, Inject, Input, OnInit } from '@angular/core';
import { MDC_DIALOG_DATA, MdcDialog, MdcDialogRef, MdcSnackbar } from '@angular-mdc/web';
import { Config, ConfigService } from 'kng2-core';
import { i18n } from '../../common';

@Component({
  selector: 'kng-corpus-text-dlg',
  styles: [`
    mdc-dialog-surface {
      min-width: 900px;
      width: 900px;
      min-height: 600px;
      max-width: 900px;
    }
  `],
  template: `
    <mdc-dialog>
      <mdc-dialog-surface>
        <mdc-dialog-title>{{ title }}</mdc-dialog-title>
        <mdc-dialog-content>
          <textarea rows="32" [(ngModel)]="text" style="width:100%"></textarea>
        </mdc-dialog-content>
        <mdc-dialog-actions>
          <button mdcDialogButton mdcDialogAction="close">Annuler</button>
          <button mdcDialogButton (click)="close(text)">OK</button>
        </mdc-dialog-actions>
      </mdc-dialog-surface>
    </mdc-dialog>
  `
})
export class KngCorpusTextDlgComponent {
  title: string;
  text: string;

  constructor(
    public $dlgRef: MdcDialogRef<KngCorpusTextDlgComponent>,
    @Inject(MDC_DIALOG_DATA) data: { title: string, text: string }
  ) {
    this.title = data.title;
    this.text = data.text || '';
  }

  close(value) {
    this.$dlgRef.close(value);
  }
}

@Component({
  selector: 'kng-corpus-themes',
  templateUrl: './kng-corpus-themes.component.html',
  styleUrls: ['./kng-corpus-themes.component.scss']
})
export class KngCorpusThemesComponent implements OnInit {
  @Input() config: Config;
  themes: any[] = [];

  constructor(
    private $config: ConfigService,
    private $dlg: MdcDialog,
    private $snack: MdcSnackbar,
    public $i18n: i18n
  ) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.$config.getCorpus().subscribe(themes => {
      this.themes = (themes || []).map(theme => this.prepare(theme));
    }, err => this.$snack.open(err.error || 'Corpus', 'OK'));
  }

  prepare(theme) {
    theme.active = theme.disabled !== true;
    theme.frontend = theme.frontend || {};
    theme.frontend.name = theme.frontend.name || { fr: theme.displayName || '', en: '' };
    theme.frontend.description = theme.frontend.description || { fr: theme.description || '', en: '' };
    theme.frontend.frontend = theme.frontend.frontend || { pinned: true, image: '', color: '' };
    theme.mapllm = theme.mapllm || { raw: { prompt: '' }, mds: { prompt: '' } };
    return theme;
  }

  openText(theme, field: 'body' | 'raw' | 'mds') {
    const current = field === 'body'
      ? theme.body
      : theme.mapllm[field].prompt;
    const title = field === 'body' ? 'Brief' : (field === 'raw' ? 'mapllm.raw' : 'mapllm.mds');
    const ref = this.$dlg.open(KngCorpusTextDlgComponent, {
      data: { title, text: current }
    });
    ref.afterClosed().subscribe(value => {
      if (value == null) return;
      if (field === 'body') theme.body = value;
      else theme.mapllm[field].prompt = value;
    });
  }

  onImage(url) {
    if (url === 'rejected') {
      this.$snack.open(this.$i18n.label().img_max_sz, 'OK');
    }
  }

  save(theme, action: 'save' | 'candidate' | 'publish') {
    const payload = {
      action: action,
      slug: theme.ragSlug,
      displayName: theme.frontend.name.fr,
      description: theme.frontend.description.fr,
      body: theme.body,
      disabled: theme.active === false,
      activeFrom: theme.activeFrom,
      activeTo: theme.activeTo,
      mapllm: theme.mapllm,
      frontend: theme.frontend
    };
    this.$config.saveCorpus(payload).subscribe(result => {
      if (action === 'save' && result && result.ragSlug) {
        const index = this.themes.findIndex(item => item.ragSlug === result.ragSlug);
        if (index >= 0) this.themes[index] = this.prepare(result);
      }
      this.$snack.open(action === 'save' ? 'Enregistré' : result.status, 'OK');
    }, err => this.$snack.open(err.error || 'Corpus', 'OK'));
  }
}
