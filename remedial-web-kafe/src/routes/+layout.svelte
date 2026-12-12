<script lang="ts">
 import type {Snippet} from 'svelte';import {sesi} from '$lib/auth.svelte';import './style.css';
 let {children}:{children:Snippet}=$props();
</script>
<svelte:head><title>Kafe Kampus — Menu & Stok</title><meta name="description" content="Katalog menu dan manajemen stok Kafe Kampus"/></svelte:head>
<header class="navbar"><a class="brand" href="/"><span class="brand-mark">K</span><span>Kafe<span class="brand-light">Kampus</span></span></a><nav><a href="/">Beranda</a><a href="/menu">Katalog Menu</a><a href="/admin/menu">Admin</a>{#if !sesi.token}<a class="nav-login" href="/login">Masuk Admin ↗</a>{:else}<a class="nav-login" href="/admin/menu">Dashboard ↗</a>{/if}</nav></header>
<main class="container">{@render children()}</main>
<footer class="footer">Kafe Kampus <span>•</span> Sistem Katalog Menu & Manajemen Stok</footer>
