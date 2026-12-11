(function () {
      if ('scrollRestoration' in history) {
        history.scrollRestoration = 'manual';
      }
      var navEntries = (typeof performance !== 'undefined' && performance.getEntriesByType)
        ? performance.getEntriesByType('navigation')
        : [];
      var navType = (navEntries && navEntries.length) ? navEntries[0].type : '';
      var isReload = navType === 'reload' || (typeof performance !== 'undefined' && performance.navigation && performance.navigation.type === 1);
      var hash = window.location.hash || '';
      var isPaperDeepLink = hash.indexOf('#paper/') === 0;
      if (isReload || !isPaperDeepLink) {
        if (hash) {
          try {
            history.replaceState(null, '', window.location.pathname + window.location.search);
          } catch (e) {}
        }
        window.__b4bForceTop = true;
      }
    })();
