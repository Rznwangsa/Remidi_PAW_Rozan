<script lang="ts">
 import MenuCard from '$lib/MenuCard.svelte';let {data}=$props();let kataKunci=$state('');let kategoriDipilih=$state('Semua');
 const tersaring=$derived(data.menu.filter((m:any)=>m.nama.toLowerCase().includes(kataKunci.trim().toLowerCase())&&(kategoriDipilih==='Semua'||m.kategori===kategoriDipilih)));
</script>
<div class="page-heading"><div><span class="eyebrow">OUR SELECTION</span><h1>Katalog <em>Menu</em></h1><p>Temukan sajian favoritmu hari ini.</p></div><span class="api-status" class:offline={!data.dariApi}><i></i>{data.dariApi?'Terhubung ke API':'Mode Offline (Data Cadangan)'}</span></div>
<div class="filter-panel"><label class="search-box"><span>⌕</span><input bind:value={kataKunci} placeholder="Cari nama menu..." aria-label="Cari nama menu"/><kbd>SEARCH</kbd></label><label class="select-box"><span>Kategori</span><select bind:value={kategoriDipilih}><option>Semua</option><option>Kopi</option><option>Non-Kopi</option><option>Makanan</option></select></label></div>
<div class="results-line"><span>Menampilkan <strong>{tersaring.length}</strong> menu</span><span>MENU KAFE KAMPUS</span></div>
{#if tersaring.length}<div class="menu-grid">{#each tersaring as menu (menu.id)}<MenuCard {menu}/>{/each}</div>{:else}<div class="empty-state"><span>⌕</span><h3>Menu tidak ditemukan</h3><p>Coba kata kunci atau kategori lainnya.</p></div>{/if}
