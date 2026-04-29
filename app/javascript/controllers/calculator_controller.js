import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = [ "expression", "display", "form", "offlineBadge", "unsyncedCount", "toast", "toastMessage", "themeIcon" ]

  connect() {
    this.initTheme()
    this.updateOnlineStatus()
    window.addEventListener('online',  () => this.updateOnlineStatus())
    window.addEventListener('offline', () => this.updateOnlineStatus())
  }

  // 入力処理
  input(event) {
    const val = event.target.dataset.value
    if (val === "=") {
      this.calculate()
    } else {
      this.expressionTarget.value += val
      this.updateDisplay()
    }
  }

  updateDisplay() {
    this.displayTarget.textContent = this.expressionTarget.value || "0"
  }

  // 計算と同期
  calculate() {
    let expr = this.expressionTarget.value.trim()
    if (!expr) return

    // カッコ補完
    const openCount = (expr.match(/\(/g) || []).length
    const closeCount = (expr.match(/\)/g) || []).length
    if (openCount > closeCount) expr += ")".repeat(openCount - closeCount)
    this.expressionTarget.value = expr

    try {
      const result = math.evaluate(expr)
      this.displayTarget.textContent = result
      
      this.saveLocal(expr, result)
      if (navigator.onLine) this.formTarget.requestSubmit()
    } catch (e) {
      this.displayTarget.textContent = "Error"
    }
  }

  saveLocal(expr, result) {
    let history = JSON.parse(localStorage.getItem("calc_history") || "[]")
    history.push({ expression: expr, result: result, synced: false })
    localStorage.setItem("calc_history", JSON.stringify(history))
    this.updateUnsyncedCount()
  }

  async updateOnlineStatus() {
    const isOnline = navigator.onLine
    this.offlineBadgeTarget.classList.toggle("hidden", isOnline)
    if (isOnline) await this.syncWithServer()
  }

  async syncWithServer() {
    let history = JSON.parse(localStorage.getItem("calc_history") || "[]")
    const unsynced = history.filter(i => !i.synced)
    if (unsynced.length === 0) return

    for (let item of unsynced) {
      const response = await fetch(this.formTarget.action, {
        method: "POST",
        headers: { 
          "Content-Type": "application/json", 
          "X-CSRF-Token": document.querySelector('meta[name="csrf-token"]').content 
        },
        body: JSON.stringify({ calculation: { expression: item.expression, result: item.result } })
      })
      if (response.ok) item.synced = true
    }
    localStorage.setItem("calc_history", JSON.stringify(history))
    this.showToast(`${unsynced.length}件同期しました`)
    this.updateUnsyncedCount()
  }

  updateUnsyncedCount() {
    const history = JSON.parse(localStorage.getItem("calc_history") || "[]")
    this.unsyncedCountTarget.textContent = history.filter(i => !i.synced).length
  }

  initTheme() {
    const theme = localStorage.getItem("theme") || "light"
    document.documentElement.setAttribute("data-theme", theme)
  }

  toggleTheme() {
    const current = document.documentElement.getAttribute("data-theme")
    const next = current === "dark" ? "light" : "dark"
    document.documentElement.setAttribute("data-theme", next)
    localStorage.setItem("theme", next)
  }

  showToast(msg) {
    this.toastMessageTarget.textContent = msg
    this.toastTarget.classList.remove("hidden")
    setTimeout(() => this.toastTarget.classList.add("hidden"), 3000)
  }

  clear() {
    this.expressionTarget.value = ""
    this.displayTarget.textContent = "0"
  }
}