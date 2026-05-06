// schemas/restaurantBookingType.ts
import {defineType, defineField} from 'sanity'

export const restaurantBookingType = defineType({
  name: 'restaurantBooking',
  title: 'Бронювання столика',
  type: 'document',
  fields: [
    defineField({
      name: 'user_name',
      title: 'Імʼя гостя',
      type: 'string',
      validation: (Rule) => Rule.required().min(2).error('Імʼя обовʼязкове'),
    }),
    defineField({
      name: 'user_phone',
      title: 'Телефон для звʼязку',
      type: 'string',
      validation: (Rule) =>
        Rule.required()
          .regex(/^\+38 \(\d{3}\) \d{3}-\d{2}-\d{2}$|^\+?[0-9\s\-()]{10,20}$/, {
            name: 'phone',
            invert: false,
          })
          .error('Введіть номер у форматі: +38 (0XX) XXX-XX-XX'),
    }),
    defineField({
      name: 'user_email',
      title: 'Email (необовʼязково)',
      type: 'string',
      validation: (Rule) =>
        Rule.custom((value) => {
          if (!value || value.trim() === '') return true
          const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
          return emailRe.test(value) ? true : 'Введіть коректний email'
        }),
    }),
    defineField({
      name: 'booking_date',
      title: 'Дата бронювання',
      type: 'date',
      options: {dateFormat: 'YYYY-MM-DD'},
      validation: (Rule) => Rule.required().error('Дата обовʼязкова'),
    }),
    defineField({
      name: 'booking_time',
      title: 'Час',
      type: 'string',
      options: {
        list: [
          {title: '12:00', value: '12:00'},
          {title: '12:30', value: '12:30'},
          {title: '13:00', value: '13:00'},
          {title: '13:30', value: '13:30'},
          {title: '14:00', value: '14:00'},
          {title: '18:00', value: '18:00'},
          {title: '18:30', value: '18:30'},
          {title: '19:00', value: '19:00'},
          {title: '19:30', value: '19:30'},
          {title: '20:00', value: '20:00'},
          {title: '20:30', value: '20:30'},
          {title: '21:00', value: '21:00'},
        ],
        layout: 'dropdown',
      },
      validation: (Rule) => Rule.required().error('Час обовʼязковий'),
    }),
    defineField({
      name: 'guests_count',
      title: 'Кількість гостей',
      type: 'number',
      validation: (Rule) =>
        Rule.required().integer().min(1).max(20).error('Вкажіть кількість гостей (1–20)'),
    }),
    defineField({
      name: 'notes',
      title: 'Побажання',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'status',
      title: 'Статус бронювання',
      type: 'string',
      options: {
        list: [
          {title: 'На модерації', value: 'pending'},
          {title: 'Підтверджено', value: 'confirmed'},
          {title: 'Скасовано', value: 'cancelled'},
        ],
        layout: 'dropdown',
      },
      initialValue: 'pending',
      validation: (Rule) => Rule.required().error('Статус обовʼязковий'),
    }),
  ],
  preview: {
    select: {
      title: 'user_name',
      subtitle: 'booking_date',
      media: 'status',
    },
    prepare({title, subtitle}) {
      return {
        title: title ?? 'Без імені',
        subtitle: subtitle ? `📅 ${subtitle}` : 'Дата не вказана',
      }
    },
  },
})
