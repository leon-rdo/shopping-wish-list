// Service Worker para Lista de Desejos PWA
const CACHE_NAME = "wishlist-v1.0.0";
const STATIC_CACHE_NAME = `${CACHE_NAME}-static`;
const DYNAMIC_CACHE_NAME = `${CACHE_NAME}-dynamic`;

// Recursos para cache estático (sempre em cache)
const STATIC_ASSETS = [
  "/",
  "/index.html",
  "/src/main.js",
  "/assets/styles/animations.css",
  "/assets/styles/base.css",
  "/assets/styles/layout.css",
  "/assets/styles/utilities.css",
  "/assets/favicon.ico",
  "/manifest.json",
  "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap",
  "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css",
];

// Recursos para cache dinâmico (cache conforme uso)
const DYNAMIC_ASSETS_PATTERNS = [
  /^https:\/\/fonts\.googleapis\.com\//,
  /^https:\/\/fonts\.gstatic\.com\//,
  /^https:\/\/cdnjs\.cloudflare\.com\/ajax\/libs\/font-awesome\//,
];

// Páginas offline
const OFFLINE_PAGE = "/offline.html";

// Event listener para instalação do SW
self.addEventListener("install", (event) => {
  console.log("[SW] Instalando Service Worker...");

  event.waitUntil(
    caches
      .open(STATIC_CACHE_NAME)
      .then((cache) => {
        console.log("[SW] Cache estático criado");
        return cache.addAll(STATIC_ASSETS);
      })
      .then(() => {
        console.log("[SW] Recursos estáticos em cache");
        return self.skipWaiting(); // Força ativação do novo SW
      })
      .catch((error) => {
        console.error("[SW] Erro ao criar cache estático:", error);
      })
  );
});

// Event listener para ativação do SW
self.addEventListener("activate", (event) => {
  console.log("[SW] Ativando Service Worker...");

  event.waitUntil(
    // Limpa caches antigos
    caches
      .keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames.map((cacheName) => {
            if (
              cacheName !== STATIC_CACHE_NAME &&
              cacheName !== DYNAMIC_CACHE_NAME
            ) {
              console.log("[SW] Removendo cache antigo:", cacheName);
              return caches.delete(cacheName);
            }
          })
        );
      })
      .then(() => {
        console.log("[SW] Service Worker ativado");
        return self.clients.claim(); // Toma controle imediatamente
      })
  );
});

// Event listener para interceptar requisições
self.addEventListener("fetch", (event) => {
  const { request } = event;

  // Ignora requisições não HTTP
  if (!request.url.startsWith("http")) {
    return;
  }

  // Estratégia diferente para diferentes tipos de recursos
  if (request.method === "GET") {
    // Cache first para recursos estáticos
    if (
      STATIC_ASSETS.includes(request.url) ||
      DYNAMIC_ASSETS_PATTERNS.some((pattern) => pattern.test(request.url))
    ) {
      event.respondWith(cacheFirst(request));
    }
    // Network first para páginas HTML
    else if (request.headers.get("accept")?.includes("text/html")) {
      event.respondWith(networkFirst(request));
    }
    // Stale while revalidate para outros recursos
    else {
      event.respondWith(staleWhileRevalidate(request));
    }
  }
});

// Estratégia Cache First (para recursos estáticos)
async function cacheFirst(request) {
  try {
    const cachedResponse = await caches.match(request);
    if (cachedResponse) {
      return cachedResponse;
    }

    const networkResponse = await fetch(request);
    if (networkResponse.ok) {
      const cache = await caches.open(STATIC_CACHE_NAME);
      cache.put(request, networkResponse.clone());
    }
    return networkResponse;
  } catch (error) {
    console.warn("[SW] Cache first falhou:", error);
    return new Response("Recurso não disponível offline", { status: 503 });
  }
}

// Estratégia Network First (para páginas HTML)
async function networkFirst(request) {
  try {
    const networkResponse = await fetch(request);
    if (networkResponse.ok) {
      const cache = await caches.open(DYNAMIC_CACHE_NAME);
      cache.put(request, networkResponse.clone());
    }
    return networkResponse;
  } catch (error) {
    console.warn("[SW] Network first falhou, buscando no cache:", error);

    const cachedResponse = await caches.match(request);
    if (cachedResponse) {
      return cachedResponse;
    }

    // Retorna página offline se disponível
    const offlinePage = await caches.match(OFFLINE_PAGE);
    if (offlinePage) {
      return offlinePage;
    }

    return new Response(
      "<!DOCTYPE html><html><head><title>Offline</title></head><body><h1>Você está offline</h1><p>Verifique sua conexão com a internet.</p></body></html>",
      { headers: { "Content-Type": "text/html" } }
    );
  }
}

// Estratégia Stale While Revalidate
async function staleWhileRevalidate(request) {
  const cache = await caches.open(DYNAMIC_CACHE_NAME);
  const cachedResponse = await cache.match(request);

  const networkResponse = fetch(request)
    .then((response) => {
      if (response.ok) {
        cache.put(request, response.clone());
      }
      return response;
    })
    .catch(() => {
      // Silently fail network requests
      return null;
    });

  return (
    cachedResponse ||
    networkResponse ||
    new Response("Recurso não disponível", { status: 503 })
  );
}

// Event listener para sincronização em background
self.addEventListener("sync", (event) => {
  if (event.tag === "sync-wishlist") {
    console.log("[SW] Sincronizando dados da lista...");
    event.waitUntil(syncWishlistData());
  }
});

// Função para sincronizar dados quando voltar online
async function syncWishlistData() {
  try {
    // Aqui você implementaria a lógica de sincronização
    // com seu backend/database
    console.log("[SW] Dados sincronizados com sucesso");

    // Notifica os clientes sobre a sincronização
    const clients = await self.clients.matchAll();
    clients.forEach((client) => {
      client.postMessage({
        type: "SYNC_COMPLETE",
        payload: { success: true },
      });
    });
  } catch (error) {
    console.error("[SW] Erro na sincronização:", error);
  }
}

// Event listener para notificações push
self.addEventListener("push", (event) => {
  if (event.data) {
    const data = event.data.json();
    const options = {
      body: data.body,
      icon: "/android-icon-192x192.png",
      badge: "/badge-72x72.png",
      vibrate: [100, 50, 100],
      data: {
        dateOfArrival: Date.now(),
        primaryKey: data.primaryKey || 1,
      },
      actions: [
        {
          action: "explore",
          title: "Ver Lista",
          icon: "/action-explore.png",
        },
        {
          action: "close",
          title: "Fechar",
          icon: "/action-close.png",
        },
      ],
    };

    event.waitUntil(
      self.registration.showNotification(
        data.title || "Lista de Desejos",
        options
      )
    );
  }
});

// Event listener para cliques em notificações
self.addEventListener("notificationclick", (event) => {
  event.notification.close();

  if (event.action === "explore") {
    event.waitUntil(clients.openWindow("/"));
  } else if (event.action === "close") {
    // Notificação já foi fechada
    return;
  } else {
    // Clique na notificação (não em ação específica)
    event.waitUntil(
      clients.matchAll().then((clientList) => {
        if (clientList.length > 0) {
          return clientList[0].focus();
        }
        return clients.openWindow("/");
      })
    );
  }
});

// Event listener para mensagens dos clientes
self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }

  if (event.data && event.data.type === "CACHE_NEW_ROUTE") {
    const { url } = event.data;
    event.waitUntil(
      caches.open(DYNAMIC_CACHE_NAME).then((cache) => {
        return cache.add(url);
      })
    );
  }
});

// Limpeza periódica do cache
self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "CLEAN_OLD_CACHES") {
    event.waitUntil(cleanOldCaches());
  }
});

async function cleanOldCaches() {
  const cache = await caches.open(DYNAMIC_CACHE_NAME);
  const requests = await cache.keys();
  const now = Date.now();
  const maxAge = 7 * 24 * 60 * 60 * 1000; // 7 dias

  const deletePromises = requests.map(async (request) => {
    const response = await cache.match(request);
    const dateHeader = response?.headers.get("date");
    if (dateHeader) {
      const responseDate = new Date(dateHeader).getTime();
      if (now - responseDate > maxAge) {
        return cache.delete(request);
      }
    }
  });

  await Promise.all(deletePromises);
  console.log("[SW] Cache antigo limpo");
}

// Tratamento de erros do Service Worker
self.addEventListener("error", (event) => {
  console.error("[SW] Erro no Service Worker:", event.error);
});

self.addEventListener("unhandledrejection", (event) => {
  console.error("[SW] Promise rejeitada no SW:", event.reason);
});

console.log("[SW] Service Worker carregado");
