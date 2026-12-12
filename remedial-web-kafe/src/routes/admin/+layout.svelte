<script lang="ts">
 import type {Snippet} from 'svelte';import {goto} from '$app/navigation';import {sesi,logout} from '$lib/auth.svelte';
 let {children}:{children:Snippet}=$props();$effect(()=>{if(!sesi.token)goto('/login');});
</script>
{#if sesi.token}<div class="admin-top"><div><span class="admin-dot"></span><strong>Dashboard Admin</strong><span class="admin-email">{sesi.user?.email??'Admin'}</span></div><button class="btn-logout" onclick={logout}>Keluar ↗</button></div>{@render children()}{:else}<p class="redirect-msg">Mengalihkan ke halaman login...</p>{/if}
