import { onMounted, onBeforeUnmount } from 'vue'

/**
 * Anime l'apparition des éléments .reveal au scroll (IntersectionObserver).
 * À appeler dans setup() de chaque page.
 */
export function useReveal() {
  let observer: IntersectionObserver | null = null

  onMounted(() => {
    const els = document.querySelectorAll<HTMLElement>('.reveal')
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer?.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.15 }
    )
    els.forEach((el) => observer!.observe(el))
  })

  onBeforeUnmount(() => observer?.disconnect())
}
