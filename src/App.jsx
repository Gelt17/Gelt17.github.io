import { useEffect, useState } from 'react'
import { createClient } from '@supabase/supabase-js'
import { SITE_CONFIG as C } from './config'
import './App.css'

const supabase = C.supabaseUrl && C.supabaseAnonKey
  ? createClient(C.supabaseUrl, C.supabaseAnonKey)
  : null

const topics = [
  ['01', 'Математика — начальные классы, 5–6 классы', ''],
  ['02', 'Алгебра — 7–11 классы', ''],
  ['03', 'Геометрия — 7–11 классы', ''],
  ['04', 'Подготовка к ОГЭ', ''],
  ['05', 'Подготовка к ЕГЭ', ''],
  ['06', 'Подготовка к олимпиадам', ''],
  ['07', 'Подготовка к экзаменам в колледжах', ''],
]

const tickerSequence = 'Δ · МАТЕМАТИКА БЕЗ ГРАНИЦ · a² + b² = c² · АЛГЕБРА · D = b² − 4ac · ГЕОМЕТРИЯ · S = πr² · АНАЛИЗ · (a + b)² = a² + 2ab + b² · ЛОГИКА · sin²x + cos²x = 1 · Δ · МАТЕМАТИКА БЕЗ ГРАНИЦ · eⁱπ + 1 = 0 · Δ · МАТЕМАТИКА БЕЗ ГРАНИЦ · ∑ₖ₌₁ⁿ k = n(n + 1)/2 · '

function BookingButton({ children = 'Записаться на занятие', className = '' }) {
  return <a className={`button ${className}`} href={C.bookingUrl} target="_blank" rel="noreferrer">{children}<span aria-hidden="true">↗</span></a>
}

function App() {
  const [reviews, setReviews] = useState([])
  const [reviewStatus, setReviewStatus] = useState('')
  const [maxCopyStatus, setMaxCopyStatus] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const [photoTransform, setPhotoTransform] = useState('')

  useEffect(() => {
    const nodes = document.querySelectorAll('[data-reveal]')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('is-visible'))
    }, { threshold: 0.12 })
    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const hash = window.location.hash.slice(1)
    if (!hash) return

    const frame = window.requestAnimationFrame(() => {
      document.getElementById(hash)?.scrollIntoView({ block: 'start' })
    })
    return () => window.cancelAnimationFrame(frame)
  }, [])

  useEffect(() => {
    if (!supabase) return
    supabase
      .from('reviews')
      .select('id,name,text,rating,created_at')
      .eq('status', 'approved')
      .order('created_at', { ascending: false })
      .then(({ data, error }) => {
        if (!error) setReviews(data || [])
      })
  }, [])

  const submitReview = async (event) => {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)
    const name = String(formData.get('name') || '').trim()
    const text = String(formData.get('text') || '').trim()
    const ratingValue = Number(formData.get('rating') || 0)
    if (!supabase) {
      setReviewStatus('Для отправки отзывов необходимо подключить Supabase.')
      return
    }
    if (name.length < 2) {
      setReviewStatus('Укажите имя или псевдоним.')
      return
    }
    if (text.length < 10) {
      setReviewStatus('Текст отзыва должен содержать не менее 10 символов.')
      return
    }
    if (text.length > 1200) {
      setReviewStatus('Текст отзыва не должен превышать 1200 символов.')
      return
    }
    if (/https?:\/\/|www\./i.test(text) || /(.)\1{8,}/i.test(text)) {
      setReviewStatus('Сообщение не прошло простую проверку на спам.')
      return
    }
    setReviewStatus('Отправка...')
    const { error } = await supabase.from('reviews').insert({
      name,
      text,
      rating: ratingValue || null,
      status: 'pending',
    })
    setReviewStatus(error ? `Не удалось отправить отзыв: ${error.message}` : 'Отзыв отправлен и ожидает модерации.')
    if (!error) form.reset()
  }

  const movePhoto = (event) => {
    if (window.matchMedia('(max-width: 760px)').matches) return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    setPhotoTransform(`perspective(900px) rotateY(${x * 4}deg) rotateX(${y * -4}deg)`)
  }

  const closeMenu = () => setMenuOpen(false)
  const copyMaxNumber = async () => {
    try {
      await navigator.clipboard.writeText(C.maxPhoneNumber)
      setMaxCopyStatus('Номер скопирован')
    } catch {
      setMaxCopyStatus('Не удалось скопировать. Выделите номер и скопируйте его вручную.')
    }
  }

  return (
    <>
      <header className="header">
        <a className="brand" href="#top" aria-label={`${C.siteName} — на главную`}><b>Δ</b><span>{C.siteName}</span></a>
        <button className="menuButton" type="button" aria-label="Открыть меню" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>Меню</button>
        <nav className={menuOpen ? 'nav is-open' : 'nav'} aria-label="Основная навигация">
          <a href="#approach" onClick={closeMenu}>Подход</a>
          <a href="#topics" onClick={closeMenu}>Направления</a>
          <a href="#price" onClick={closeMenu}>Стоимость</a>
          <a href="#reviews" onClick={closeMenu}>Отзывы</a>
          <a href="#contacts" onClick={closeMenu}>Контакты</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero section">
          <div className="heroCopy">
            <p className="eyebrow">Репетитор по математике</p>
            <h1 aria-label="Олег Александрович Тыртышный">
              <span>Олег Александрович</span>
              <span>Тыртышный</span>
            </h1>
            <p className="lead">Помогаю последовательно разбирать математику и делать сложные темы понятнее.</p>
            <div className="heroFacts">
              <div><small>Опыт преподавания</small><strong>{C.experience}</strong></div>
              <div><small>Занятие</small><strong>{C.price} ₽ <em>/ 60 мин</em></strong></div>
            </div>
            <div className="heroActions">
              <BookingButton />
              <span className="trialNote">Программа первого занятия — бесплатно</span>
            </div>
          </div>
          <div className="heroVisual" onMouseMove={movePhoto} onMouseLeave={() => setPhotoTransform('')}>
            <div className="photoFrame" style={{ transform: photoTransform }}>
              <img src={`${import.meta.env.BASE_URL}${C.heroPhoto}`} alt="Олег Александрович Тыртышный" />
              <div className="photoMark">Δ</div>
            </div>
          </div>
        </section>

        <div className="ticker" aria-hidden="true">
          <div>{tickerSequence}{tickerSequence}</div>
        </div>

        <section className="approach section" id="approach" data-reveal>
          <div className="sectionLabel"><span>01</span><p>Обучение и подход</p></div>
          <div className="approachGrid">
            <h2>Понимать математику важнее, чем запомнить решение.</h2>
            <div className="approachText">
              <p>Моя задача — не просто помочь решить очередное уравнение, а научить понимать математику. Мы не заучиваем готовые решения и не ищем готовые ответы: шаг за шагом разбираемся в логике теории, выясняем, почему работают формулы и правила, а затем учимся применять знания на практике.</p>
              <p>Мне важно, чтобы ученик понял не только одну конкретную задачу, но и принцип её решения — и смог справиться с похожими заданиями самостоятельно.</p>
            </div>
          </div>
          <div className="approachDetails">
            <article className="approachDetail">
              <span>01</span>
              <div>
                <h3>Индивидуальная траектория</h3>
                <p>Для каждого ученика составляю план занятий с учётом его текущего уровня знаний, целей, сильных сторон и тем, которым нужно уделить больше внимания.</p>
              </div>
            </article>
            <article className="approachDetail">
              <span>02</span>
              <div>
                <h3>Прозрачность результатов</h3>
                <p>Раз в месяц отправляю родителям отчёт о проделанной работе: какие темы изучили, что уже хорошо получается, какие трудности удалось преодолеть и над чем предстоит работать дальше.</p>
              </div>
            </article>
          </div>
        </section>

        <section className="topics section" id="topics" data-reveal>
          <div className="sectionLabel"><span>02</span><p>Направления подготовки</p></div>
          <div className="topicList">
            {topics.map(([number, title, text]) => (
              <article className="topic" key={title}>
                <span>{number}</span><h3>{title}</h3><p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="price section" id="price" data-reveal>
          <div className="sectionLabel"><span>03</span><p>Стоимость</p></div>
          <div className="pricePanel">
            <div><p>Одно занятие</p><strong>{C.price}<small> ₽</small></strong><span>60 минут</span></div>
            <div className="trial"><p>Первое пробное занятие</p><strong>Бесплатно</strong><BookingButton /></div>
          </div>
        </section>

        <section className="reviews section" id="reviews" data-reveal>
          <div className="sectionLabel"><span>04</span><p>Отзывы</p></div>
          <div className="reviewsGrid">
            <div>
              {reviews.length === 0 ? (
                <div className="emptyReviews">Пока нет опубликованных отзывов.</div>
              ) : reviews.map((review) => (
                <article className="review" key={review.id}>
                  <h3>{review.name}</h3>
                  {review.rating ? <div className="rating" aria-label={`Оценка ${review.rating} из 5`}>{'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}</div> : null}
                  <p>{review.text}</p>
                </article>
              ))}
            </div>
            <form className="reviewForm" onSubmit={submitReview}>
              <h3>Оставить отзыв</h3>
              <label>Имя или псевдоним<input name="name" minLength="2" maxLength="60" required placeholder="Как вас представить" /></label>
              <label>Текст отзыва<textarea name="text" minLength="10" maxLength="1200" required placeholder="Поделитесь впечатлением" /></label>
              <label>Оценка (необязательно)<select name="rating" defaultValue=""><option value="">Не выбирать</option><option value="5">5 — отлично</option><option value="4">4</option><option value="3">3</option><option value="2">2</option><option value="1">1</option></select></label>
              <button type="submit" className="button">Отправить отзыв</button>
              {reviewStatus && <p className="formStatus" role="status">{reviewStatus}</p>}
            </form>
          </div>
        </section>

        <section className="contacts section" id="contacts" data-reveal>
          <div className="sectionLabel"><span>05</span><p>Контакты</p></div>
          <div className="contactPanel">
            <h2>Начнём с пробного занятия</h2>
            <p>Выберите удобный способ связи.</p>
            <div className="contactActions">
              <BookingButton className="buttonLight" />
              <div className="contactMethods">
                <div className="maxContact">
                  <span className="contactMethodLabel">MAX</span>
                  <button className="maxNumber" type="button" onClick={copyMaxNumber} aria-label={`Скопировать номер MAX ${C.maxPhoneNumber}`}>
                    {C.maxPhoneNumber}<span aria-hidden="true">⧉</span>
                  </button>
                  {maxCopyStatus && <span className="copyStatus" role="status">{maxCopyStatus}</span>}
                </div>
                <a className="vkLink" href={C.vkUrl} target="_blank" rel="noreferrer">
                  <span className="contactMethodLabel">ВКонтакте</span>
                  <span>vk.ru/aku97 ↗</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <a className="brand footerBrand" href="#top"><b>Δ</b><span>{C.siteName}</span></a>
        <p>{C.tutorName}</p>
        <div className="footerLinks"><a href={C.vkUrl} target="_blank" rel="noreferrer">ВКонтакте</a></div>
        <small>© {new Date().getFullYear()}</small>
      </footer>
    </>
  )
}

export default App
