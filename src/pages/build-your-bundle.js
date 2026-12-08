import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import Layout from '@theme/Layout';
import { useBaseUrlUtils } from '@docusaurus/useBaseUrl';
import clsx from 'clsx';
import {
  FiDownload,
  FiExternalLink,
  FiSearch,
  FiCheck,
  FiX,
  FiPackage,
  FiFolder,
  FiUsers,
  FiBarChart2,
  FiDollarSign,
  FiCpu,
  FiLayers,
  FiGrid,
  FiLoader,
  FiAlertTriangle,
  FiChevronLeft,
  FiChevronRight,
  FiPlus,
  FiArrowRight,
} from 'react-icons/fi';
import { mergeBundles } from '../utils/mergeBundles';
import styles from './build-your-bundle.module.css';

// Known categories, in display order. Anything new in the catalog is appended alphabetically
// with the fallback icon and colour, so adding a category never breaks the page.
const CATEGORIES = {
  Clients: { icon: FiUsers, color: '#6950f6' },
  Campaigns: { icon: FiBarChart2, color: '#0284c7' },
  'AR and GL': { icon: FiDollarSign, color: '#059669' },
  'Informer Metadata': { icon: FiCpu, color: '#d97706' },
  Other: { icon: FiFolder, color: '#64748b' },
};
const FALLBACK_CATEGORY = { icon: FiLayers, color: '#64748b' };
const categoryInfo = (name) => CATEGORIES[name] || FALLBACK_CATEGORY;

const TYPE_LABELS = { dataset: 'Dataset', query: 'Ad hoc query', report: 'Report' };
const typeLabel = (type) => TYPE_LABELS[type] || type;

// Bundles carry their own definitions, so an item's source datasource doesn't matter on import —
// except for items that read Informer's own system data, which need that datasource to exist.
const METADATA_DATASOURCE = 'Informer Metadata';
const needsMetadataDatasource = (item) => (item.datasources || []).includes(METADATA_DATASOURCE);

const DEFAULT_BUNDLE_NAME = 'Custom Informer Bundle';

// "JOIN-Default Brand Rep" -> ["JOIN", "Default Brand Rep"]
function splitTitle(title) {
  const m = title.match(/^([A-Za-z]+)-(.*)$/);
  return m ? [m[1].toUpperCase(), m[2]] : ['', title];
}

function Highlight({ text, query }) {
  if (!query || !text) return text || null;
  const idx = text.toLowerCase().indexOf(query);
  if (idx < 0) return text;
  return (
    <>
      {text.slice(0, idx)}
      <mark className={styles.mark}>{text.slice(idx, idx + query.length)}</mark>
      {text.slice(idx + query.length)}
    </>
  );
}

// Returns null when the item doesn't match, otherwise { fields } where fields is the list of
// matching fields when the hit came only from field names (so the card can say why it matched).
function searchMatch(item, query) {
  if (!query) return { fields: null };
  const haystack = `${item.title} ${item.description || ''} ${item.category || ''}`.toLowerCase();
  if (haystack.includes(query)) return { fields: null };
  const fields = (item.fields || []).filter((f) => `${f.label} ${f.alias}`.toLowerCase().includes(query));
  return fields.length ? { fields } : null;
}

function relatedItems(item, catalog) {
  const [prefix] = splitTitle(item.title);
  return catalog
    .filter(
      (other) =>
        other.slug !== item.slug &&
        (other.category === item.category || (prefix === 'JOIN' && splitTitle(other.title)[0] === 'JOIN'))
    )
    .slice(0, 4);
}

function triggerDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

export default function BuildYourBundlePage() {
  const { withBaseUrl } = useBaseUrlUtils();
  const indexUrl = withBaseUrl('/downloads/report-library/index.json');

  const [catalog, setCatalog] = useState([]);
  const [informerVersion, setInformerVersion] = useState('');
  const [loadingCatalog, setLoadingCatalog] = useState(true);
  const [catalogError, setCatalogError] = useState(null);

  const [activeCategory, setActiveCategory] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [onlySelected, setOnlySelected] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSlugs, setSelectedSlugs] = useState(() => new Set());

  const [openSlug, setOpenSlug] = useState(null);
  const [fieldFilter, setFieldFilter] = useState('');
  const [reviewOpen, setReviewOpen] = useState(false);

  const [bundleName, setBundleName] = useState(DEFAULT_BUNDLE_NAME);
  const [isMerging, setIsMerging] = useState(false);
  const [mergeError, setMergeError] = useState(null);
  const [downloadSuccess, setDownloadSuccess] = useState(null);

  const searchRef = useRef(null);

  useEffect(() => {
    fetch(indexUrl)
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to load catalog (${res.status})`);
        return res.json();
      })
      .then((data) => {
        setCatalog(data.items || []);
        setInformerVersion(data.informerVersion || '');
        setLoadingCatalog(false);
      })
      .catch((err) => {
        setCatalogError(err.message);
        setLoadingCatalog(false);
      });
  }, [indexUrl]);

  const query = searchQuery.trim().toLowerCase();

  const categoryOrder = useMemo(() => {
    const present = [...new Set(catalog.map((i) => i.category || 'Uncategorized'))];
    const known = Object.keys(CATEGORIES).filter((c) => present.includes(c));
    const extra = present.filter((c) => !CATEGORIES[c]).sort();
    return [...known, ...extra];
  }, [catalog]);

  const typesPresent = useMemo(() => {
    const order = Object.keys(TYPE_LABELS);
    return [...new Set(catalog.map((i) => i.type))].sort((a, b) => order.indexOf(a) - order.indexOf(b));
  }, [catalog]);

  const bySlug = useMemo(() => Object.fromEntries(catalog.map((i) => [i.slug, i])), [catalog]);

  // Every filter except category. Category is applied separately so the rail can show
  // how many items each category would have under the current search and filters.
  const matchesBySlug = useMemo(() => {
    const out = {};
    for (const item of catalog) {
      if (typeFilter !== 'all' && item.type !== typeFilter) continue;
      if (onlySelected && !selectedSlugs.has(item.slug)) continue;
      const hit = searchMatch(item, query);
      if (hit) out[item.slug] = hit;
    }
    return out;
  }, [catalog, typeFilter, onlySelected, selectedSlugs, query]);

  const inCategory = (item, cat) => cat === 'all' || (item.category || 'Uncategorized') === cat;

  const visibleItems = useMemo(
    () => catalog.filter((i) => matchesBySlug[i.slug] && inCategory(i, activeCategory)),
    [catalog, matchesBySlug, activeCategory]
  );

  const visibleGroups = useMemo(() => {
    const cats = activeCategory === 'all' ? categoryOrder : [activeCategory];
    return cats
      .map((cat) => ({ cat, items: visibleItems.filter((i) => inCategory(i, cat)) }))
      .filter((g) => g.items.length > 0);
  }, [visibleItems, categoryOrder, activeCategory]);

  // Drawer arrows step through items in the order they're shown on screen.
  const visibleOrder = useMemo(() => visibleGroups.flatMap((g) => g.items), [visibleGroups]);

  const selectedItems = useMemo(() => catalog.filter((i) => selectedSlugs.has(i.slug)), [catalog, selectedSlugs]);

  const resetDownloadState = () => {
    setMergeError(null);
    setDownloadSuccess(null);
  };

  const toggleItem = useCallback((slug) => {
    setMergeError(null);
    setDownloadSuccess(null);
    setSelectedSlugs((prev) => {
      const next = new Set(prev);
      if (next.has(slug)) next.delete(slug);
      else next.add(slug);
      return next;
    });
  }, []);

  const setMany = (items, add) => {
    resetDownloadState();
    setSelectedSlugs((prev) => {
      const next = new Set(prev);
      for (const item of items) {
        if (add) next.add(item.slug);
        else next.delete(item.slug);
      }
      return next;
    });
  };

  const clearSelection = () => {
    resetDownloadState();
    setSelectedSlugs(new Set());
    setReviewOpen(false);
  };

  const resetFilters = () => {
    setSearchQuery('');
    setTypeFilter('all');
    setOnlySelected(false);
  };

  const openItem = (slug) => {
    setReviewOpen(false);
    setFieldFilter('');
    setOpenSlug(slug);
  };

  const stepItem = useCallback(
    (delta) => {
      const idx = visibleOrder.findIndex((i) => i.slug === openSlug);
      const next = visibleOrder[idx + delta];
      if (idx >= 0 && next) {
        setFieldFilter('');
        setOpenSlug(next.slug);
      }
    },
    [visibleOrder, openSlug]
  );

  // Close the review sheet if the selection becomes empty while it's open.
  useEffect(() => {
    if (selectedSlugs.size === 0) setReviewOpen(false);
  }, [selectedSlugs]);

  // Keyboard: "/" focuses search, Esc closes overlays, ← → step and "a" adds while the drawer is open.
  useEffect(() => {
    const onKey = (e) => {
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName || '');
      if (e.key === 'Escape') {
        setOpenSlug(null);
        setReviewOpen(false);
        return;
      }
      if (typing) return;
      if (e.key === '/') {
        e.preventDefault();
        searchRef.current?.focus();
      } else if (openSlug && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
        stepItem(e.key === 'ArrowRight' ? 1 : -1);
      } else if (openSlug && e.key.toLowerCase() === 'a' && !e.ctrlKey && !e.metaKey) {
        toggleItem(openSlug);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [openSlug, stepItem, toggleItem]);

  // Lock page scroll while the drawer or review sheet is open.
  useEffect(() => {
    const locked = Boolean(openSlug) || reviewOpen;
    document.body.style.overflow = locked ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [openSlug, reviewOpen]);

  const handleDownload = async () => {
    if (selectedSlugs.size === 0) return;
    setIsMerging(true);
    resetDownloadState();

    try {
      const buffers = await Promise.all(
        selectedItems.map(async (item) => {
          const res = await fetch(withBaseUrl(item.tgzUrl));
          if (!res.ok) throw new Error(`Failed to download "${item.title}" (${res.status})`);
          return new Uint8Array(await res.arrayBuffer());
        })
      );

      const finalName = bundleName.trim() || DEFAULT_BUNDLE_NAME;
      const result = await mergeBundles(buffers, finalName);
      const mergedBytes = result.mergedBytes || result;
      const safeFilename = finalName.replace(/[^a-z0-9_-]/gi, '_');

      triggerDownload(new Blob([mergedBytes], { type: 'application/gzip' }), `${safeFilename}.tgz`);
      if (result.csv) {
        // Small delay so browsers don't treat the second download as a duplicate click.
        setTimeout(
          () => triggerDownload(new Blob([result.csv], { type: 'text/csv;charset=utf-8;' }), `${safeFilename}-uuids.csv`),
          250
        );
      }

      setDownloadSuccess({
        bundleFilename: `${safeFilename}.tgz`,
        csvFilename: result.csv ? `${safeFilename}-uuids.csv` : null,
        count: (result.items || selectedItems).length,
      });
    } catch (err) {
      setMergeError(err.message);
    } finally {
      setIsMerging(false);
    }
  };

  const openItemData = openSlug ? bySlug[openSlug] : null;
  const metadataItemsSelected = selectedItems.filter(needsMetadataDatasource);
  const ready = !loadingCatalog && !catalogError;

  return (
    <Layout
      title="Build Your Bundle"
      description="Select and merge Informer Report Library items into a single downloadable bundle archive."
    >
      <div className={styles.page}>
        {/* Header */}
        <header className={styles.header}>
          <div className={styles.headerText}>
            <h1 className={styles.title}>
              <span className={styles.titleIcon}>
                <FiPackage />
              </span>
              Build Your Bundle
            </h1>
            <p className={styles.subtitle}>
              Pick datasets and ad hoc queries from the Report Library, then download one <code>.tgz</code> to drag
              into Informer.
              {ready && (
                <span className={styles.subtitleMeta}>
                  {' '}
                  {catalog.length} items{informerVersion && ` · Informer v${informerVersion}`}
                </span>
              )}
            </p>
          </div>
          <div className={styles.search}>
            <FiSearch className={styles.searchIcon} aria-hidden="true" />
            <input
              ref={searchRef}
              type="search"
              className={styles.searchInput}
              placeholder="Search titles, descriptions, and field names…"
              aria-label="Search the library"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery ? (
              <button
                type="button"
                className={styles.searchClear}
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
              >
                <FiX size={14} />
              </button>
            ) : (
              <kbd className={styles.searchKbd}>/</kbd>
            )}
          </div>
        </header>

        <div className={styles.body}>
          {/* Left rail */}
          <nav className={styles.rail} aria-label="Filter the library">
            <h2 className={styles.railHeading}>Categories</h2>
            <div className={styles.catList}>
              {['all', ...categoryOrder].map((cat) => {
                const isAll = cat === 'all';
                const { icon: Icon, color } = isAll ? { icon: FiGrid, color: null } : categoryInfo(cat);
                const count = catalog.filter((i) => matchesBySlug[i.slug] && inCategory(i, cat)).length;
                const selected = catalog.filter((i) => selectedSlugs.has(i.slug) && inCategory(i, cat)).length;
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    className={clsx(styles.catButton, active && styles.catButtonActive)}
                    style={color ? { '--cc': color } : undefined}
                    onClick={() => {
                      setActiveCategory(cat);
                      window.scrollTo({ top: 0 });
                    }}
                    aria-pressed={active}
                  >
                    <span className={styles.catIcon}>
                      <Icon size={13} />
                    </span>
                    <span className={styles.catName}>{isAll ? 'All items' : cat}</span>
                    <span className={styles.catCount}>{count}</span>
                    {selected > 0 && (
                      <span className={styles.catSelected} title={`${selected} in your bundle`}>
                        {selected}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <h2 className={styles.railHeading}>Type</h2>
            <div className={styles.segmented} role="group" aria-label="Filter by type">
              {['all', ...typesPresent].map((t) => (
                <button
                  key={t}
                  type="button"
                  className={clsx(styles.segButton, typeFilter === t && styles.segButtonOn)}
                  onClick={() => setTypeFilter(t)}
                  aria-pressed={typeFilter === t}
                >
                  {t === 'all' ? 'All' : t === 'query' ? 'Queries' : `${typeLabel(t)}s`}
                </button>
              ))}
            </div>

            <h2 className={styles.railHeading}>Show</h2>
            <label className={styles.checkLine}>
              <input type="checkbox" checked={onlySelected} onChange={(e) => setOnlySelected(e.target.checked)} />
              Only items in my bundle
            </label>
          </nav>

          {/* Main content */}
          <main className={styles.main}>
            {loadingCatalog && (
              <div className={styles.emptyState}>
                <FiLoader className={clsx(styles.emptyIcon, styles.spin)} />
                <p>Loading the Report Library…</p>
              </div>
            )}

            {catalogError && (
              <div className="alert alert--danger">
                <strong>Could not load the catalog.</strong> {catalogError}
              </div>
            )}

            {ready && (
              <>
                <div className={styles.listHead}>
                  <h2 className={styles.listTitle}>{activeCategory === 'all' ? 'All items' : activeCategory}</h2>
                  <span className={styles.listMeta}>
                    {visibleItems.length} shown · {visibleItems.filter((i) => selectedSlugs.has(i.slug)).length} in
                    bundle
                  </span>
                  {visibleItems.length > 0 && (
                    <button type="button" className={styles.linkButton} onClick={() => setMany(visibleItems, true)}>
                      <FiPlus size={13} /> Add all shown
                    </button>
                  )}
                </div>

                {visibleItems.length === 0 && (
                  <div className={styles.emptyState}>
                    <FiSearch className={styles.emptyIcon} />
                    <p>Nothing matches these filters.</p>
                    <button type="button" className="button button--secondary button--sm" onClick={resetFilters}>
                      Reset filters
                    </button>
                  </div>
                )}

                {visibleGroups.map(({ cat, items }) => {
                  const cards = (
                    <div className={styles.grid}>
                      {items.map((item) => (
                        <ItemCard
                          key={item.slug}
                          item={item}
                          match={matchesBySlug[item.slug]}
                          query={query}
                          selected={selectedSlugs.has(item.slug)}
                          active={openSlug === item.slug}
                          onOpen={() => openItem(item.slug)}
                          onToggle={() => toggleItem(item.slug)}
                        />
                      ))}
                    </div>
                  );

                  // A single chosen category needs no panel — the page title already names it.
                  if (activeCategory !== 'all') return <React.Fragment key={cat}>{cards}</React.Fragment>;

                  const { icon: Icon, color } = categoryInfo(cat);
                  const selectedHere = items.filter((i) => selectedSlugs.has(i.slug)).length;
                  const allIn = selectedHere === items.length;
                  return (
                    <section key={cat} className={styles.group} style={{ '--cc': color }} aria-label={cat}>
                      <div className={styles.groupHeader}>
                        <span className={styles.groupIcon}>
                          <Icon size={16} />
                        </span>
                        <h3 className={styles.groupTitle}>{cat}</h3>
                        <span className={styles.groupCount}>
                          {items.length} item{items.length === 1 ? '' : 's'}
                        </span>
                        {selectedHere > 0 && (
                          <span className={styles.groupSelected}>
                            <FiCheck size={12} /> {selectedHere} in bundle
                          </span>
                        )}
                        <button type="button" className={styles.groupAction} onClick={() => setMany(items, !allIn)}>
                          {allIn ? 'Remove all' : '+ Add all'}
                        </button>
                      </div>
                      {cards}
                    </section>
                  );
                })}
              </>
            )}
          </main>
        </div>
      </div>

      {/* Detail drawer */}
      <div
        className={clsx(styles.scrim, openItemData && styles.scrimOn)}
        onClick={() => setOpenSlug(null)}
        aria-hidden="true"
      />
      <aside
        className={clsx(styles.drawer, openItemData && styles.drawerOn)}
        aria-label="Item details"
        aria-hidden={!openItemData}
      >
        {openItemData && (
          <ItemDrawer
            item={openItemData}
            catalog={catalog}
            query={query}
            fieldFilter={fieldFilter}
            setFieldFilter={setFieldFilter}
            selectedSlugs={selectedSlugs}
            onToggle={toggleItem}
            onOpen={openItem}
            onClose={() => setOpenSlug(null)}
            canPrev={visibleOrder.findIndex((i) => i.slug === openSlug) > 0}
            canNext={(() => {
              const idx = visibleOrder.findIndex((i) => i.slug === openSlug);
              return idx >= 0 && idx < visibleOrder.length - 1;
            })()}
            onStep={stepItem}
            docHref={withBaseUrl(openItemData.docUrl)}
          />
        )}
      </aside>

      {/* Bundle dock */}
      <div className={clsx(styles.dock, selectedItems.length === 0 && styles.dockHidden)} aria-live="polite">
        <div className={styles.dockCount}>
          <strong>{selectedItems.length}</strong>
          <small>in bundle</small>
        </div>
        <div className={styles.dockChips}>
          {selectedItems.map((item) => (
            <span key={item.slug} className={styles.dockChip}>
              <button
                type="button"
                className={styles.dockChipLabel}
                onClick={() => openItem(item.slug)}
                title="Show details"
              >
                {item.title}
              </button>
              <button
                type="button"
                className={styles.dockChipRemove}
                onClick={() => toggleItem(item.slug)}
                aria-label={`Remove ${item.title}`}
              >
                <FiX size={11} />
              </button>
            </span>
          ))}
        </div>
        <button
          type="button"
          className={styles.dockGo}
          onClick={() => {
            setOpenSlug(null);
            setReviewOpen(true);
          }}
        >
          Review &amp; download <FiArrowRight size={15} />
        </button>
      </div>

      {/* Review sheet */}
      {reviewOpen && (
        <div className={styles.modal} onClick={(e) => e.target === e.currentTarget && setReviewOpen(false)}>
          <div className={styles.sheet} role="dialog" aria-modal="true" aria-labelledby="review-title">
            <div className={styles.sheetHead}>
              <h2 id="review-title">Review your bundle</h2>
              <label htmlFor="bundle-name" className={styles.sheetLabel}>
                Bundle name
              </label>
              <input
                id="bundle-name"
                className={styles.sheetName}
                value={bundleName}
                onChange={(e) => {
                  setBundleName(e.target.value);
                  setDownloadSuccess(null);
                }}
                placeholder={DEFAULT_BUNDLE_NAME}
              />
              <div className={styles.summaryGrid}>
                <div>
                  <strong>{selectedItems.length}</strong>
                  <small>items</small>
                </div>
                <div>
                  <strong>{selectedItems.filter((i) => i.type === 'dataset').length}</strong>
                  <small>datasets</small>
                </div>
                <div>
                  <strong>{selectedItems.filter((i) => i.type !== 'dataset').length}</strong>
                  <small>queries</small>
                </div>
                <div>
                  <strong>{selectedItems.reduce((n, i) => n + (i.fields || []).length, 0)}</strong>
                  <small>fields</small>
                </div>
              </div>
            </div>

            <div className={styles.sheetList}>
              {categoryOrder
                .filter((cat) => selectedItems.some((i) => inCategory(i, cat)))
                .map((cat) => (
                  <div key={cat}>
                    <div className={styles.sheetGroup}>{cat}</div>
                    {selectedItems
                      .filter((i) => inCategory(i, cat))
                      .map((item) => (
                        <div key={item.slug} className={styles.sheetRow}>
                          <span className={styles.sheetRowTitle}>{item.title}</span>
                          <TypeBadge type={item.type} />
                          <button type="button" className={styles.linkButton} onClick={() => toggleItem(item.slug)}>
                            Remove
                          </button>
                        </div>
                      ))}
                  </div>
                ))}

              {metadataItemsSelected.length > 0 && (
                <div className={clsx(styles.notice, styles.noticeMeta)}>
                  <FiAlertTriangle className={styles.noticeIcon} />
                  <span>
                    <strong>Informer Metadata datasource required.</strong> {metadataItemsSelected.length} item
                    {metadataItemsSelected.length === 1 ? ' needs' : 's need'} an Informer Metadata datasource on the
                    target Informer: {metadataItemsSelected.map((i) => i.title).join(', ')}.
                  </span>
                </div>
              )}
              <div className={styles.notice}>
                <FiAlertTriangle className={styles.noticeIcon} />
                <span>
                  <strong>Before you import:</strong> shared records (saved functions, users, and tenants) are packaged
                  in every bundle and may overwrite matching records on the target Informer.
                </span>
              </div>

              {mergeError && (
                <div className="alert alert--danger margin-top--sm">
                  <strong>Merge error:</strong> {mergeError}
                </div>
              )}
              {downloadSuccess && (
                <div className={styles.success}>
                  <FiCheck size={16} />
                  <span>
                    Downloaded <strong>{downloadSuccess.bundleFilename}</strong>
                    {downloadSuccess.csvFilename && (
                      <>
                        {' '}
                        and <strong>{downloadSuccess.csvFilename}</strong>
                      </>
                    )}{' '}
                    ({downloadSuccess.count} items).
                  </span>
                </div>
              )}
            </div>

            <div className={styles.sheetFoot}>
              <button type="button" className={styles.clearButton} onClick={clearSelection}>
                Clear bundle
              </button>
              <button type="button" className={styles.ghostButton} onClick={() => setReviewOpen(false)}>
                Keep browsing
              </button>
              <button
                type="button"
                className={styles.primaryButton}
                onClick={handleDownload}
                disabled={isMerging || selectedItems.length === 0}
              >
                {isMerging ? (
                  <>
                    <FiLoader className={styles.spin} size={16} /> Building bundle…
                  </>
                ) : (
                  <>
                    <FiDownload size={16} /> Download .tgz + UUIDs CSV
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}

function TypeBadge({ type }) {
  return (
    <span className={clsx(styles.typeBadge, type === 'dataset' ? styles.typeDataset : styles.typeQuery)}>
      {typeLabel(type)}
    </span>
  );
}

function MetadataTag() {
  return (
    <span className={styles.metaTag} title="The target Informer needs an Informer Metadata datasource">
      <FiAlertTriangle size={11} /> Needs Informer Metadata datasource
    </span>
  );
}

function ItemCard({ item, match, query, selected, active, onOpen, onToggle }) {
  const [prefix, name] = splitTitle(item.title);
  const fieldHits = match?.fields;
  return (
    <article
      className={clsx(styles.card, selected && styles.cardSelected, active && styles.cardActive)}
      onClick={onOpen}
      onKeyDown={(e) => {
        if (e.target !== e.currentTarget) return;
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen();
        }
      }}
      tabIndex={0}
      aria-label={`${item.title} — show details`}
    >
      <div className={styles.cardTop}>
        <TypeBadge type={item.type} />
        {prefix && <span className={styles.prefix}>{prefix}</span>}
      </div>
      <h4 className={styles.cardTitle}>
        <Highlight text={name} query={query} />
      </h4>
      <p className={styles.cardDesc}>
        <Highlight text={item.description} query={query} />
      </p>
      {fieldHits && (
        <div className={styles.fieldHit}>
          Field match:{' '}
          {fieldHits.slice(0, 3).map((f, n) => (
            <React.Fragment key={f.alias}>
              {n > 0 && ', '}
              <Highlight text={f.label} query={query} />
            </React.Fragment>
          ))}
          {fieldHits.length > 3 && '…'}
        </div>
      )}
      {needsMetadataDatasource(item) && (
        <div>
          <MetadataTag />
        </div>
      )}
      <div className={styles.cardFoot}>
        <span>{(item.fields || []).length} fields</span>
        <button
          type="button"
          className={clsx(styles.addButton, selected && styles.addButtonOn)}
          onClick={(e) => {
            e.stopPropagation();
            onToggle();
          }}
          aria-pressed={selected}
          aria-label={selected ? `Remove ${item.title} from bundle` : `Add ${item.title} to bundle`}
        >
          {selected ? (
            <>
              <span className={styles.addLabel}>
                <FiCheck size={13} /> Added
              </span>
              <span className={styles.removeLabel}>Remove</span>
            </>
          ) : (
            <>
              <FiPlus size={13} /> Add
            </>
          )}
        </button>
      </div>
    </article>
  );
}

function ItemDrawer({
  item,
  catalog,
  query,
  fieldFilter,
  setFieldFilter,
  selectedSlugs,
  onToggle,
  onOpen,
  onClose,
  canPrev,
  canNext,
  onStep,
  docHref,
}) {
  const selected = selectedSlugs.has(item.slug);
  const ff = fieldFilter.trim().toLowerCase();
  const fields = (item.fields || []).filter(
    (f) => !ff || `${f.label} ${f.alias} ${f.description}`.toLowerCase().includes(ff)
  );
  const related = relatedItems(item, catalog);

  return (
    <>
      <div className={styles.drawerHead}>
        <div className={styles.drawerTools}>
          <button type="button" onClick={() => onStep(-1)} disabled={!canPrev} aria-label="Previous item" title="Previous (←)">
            <FiChevronLeft />
          </button>
          <button type="button" onClick={() => onStep(1)} disabled={!canNext} aria-label="Next item" title="Next (→)">
            <FiChevronRight />
          </button>
          <button type="button" onClick={onClose} aria-label="Close details" title="Close (Esc)">
            <FiX />
          </button>
        </div>
        <TypeBadge type={item.type} />
        <h2 className={styles.drawerTitle}>{item.title}</h2>
        <p className={styles.drawerDesc}>{item.description}</p>
        <div className={styles.facts}>
          <div>
            <small>Category</small>
            <strong>{item.category}</strong>
          </div>
          <div>
            <small>Fields</small>
            <strong>{(item.fields || []).length}</strong>
          </div>
          <div>
            <small>Type</small>
            <strong>{typeLabel(item.type)}</strong>
          </div>
        </div>
        {needsMetadataDatasource(item) && (
          <div className={clsx(styles.notice, styles.noticeMeta)}>
            <FiAlertTriangle className={styles.noticeIcon} />
            <span>
              <strong>Requires an Informer Metadata datasource.</strong> This item reads Informer&apos;s own system data,
              so the target Informer must have an Informer Metadata datasource configured before it will run.
            </span>
          </div>
        )}
      </div>

      <div className={styles.drawerBody}>
        {related.length > 0 && (
          <>
            <h3 className={styles.drawerSection}>Pairs well with</h3>
            <div className={styles.related}>
              {related.map((r) => {
                const on = selectedSlugs.has(r.slug);
                return (
                  <div key={r.slug} className={styles.relatedRow}>
                    <button type="button" className={styles.relatedName} onClick={() => onOpen(r.slug)}>
                      {r.title}
                    </button>
                    <button
                      type="button"
                      className={clsx(styles.miniAdd, on && styles.miniAddOn)}
                      onClick={() => onToggle(r.slug)}
                      aria-pressed={on}
                      aria-label={on ? `Remove ${r.title}` : `Add ${r.title}`}
                    >
                      {on ? <FiCheck size={13} /> : '+ Add'}
                    </button>
                  </div>
                );
              })}
            </div>
          </>
        )}

        <h3 className={clsx(styles.drawerSection, styles.drawerSectionRow)}>
          <span>Fields ({fields.length})</span>
          <input
            className={styles.fieldFilter}
            placeholder="Filter fields…"
            aria-label="Filter fields"
            value={fieldFilter}
            onChange={(e) => setFieldFilter(e.target.value)}
          />
        </h3>
        <table className={styles.fieldTable}>
          <tbody>
            {fields.map((f) => (
              <tr key={f.alias}>
                <td>
                  <Highlight text={f.label} query={ff || query} />
                  <code>{f.alias}</code>
                </td>
                <td className={styles.fieldDesc}>{f.description || '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {fields.length === 0 && <p className={styles.listMeta}>No fields match “{fieldFilter}”.</p>}
      </div>

      <div className={styles.drawerFoot}>
        <a href={docHref} target="_blank" rel="noopener noreferrer" className={styles.docLink}>
          Full documentation <FiExternalLink size={13} />
        </a>
        <button
          type="button"
          className={clsx(styles.primaryButton, selected && styles.removeButton)}
          onClick={() => onToggle(item.slug)}
        >
          {selected ? 'Remove from bundle' : '+ Add to bundle'}
        </button>
      </div>
    </>
  );
}
