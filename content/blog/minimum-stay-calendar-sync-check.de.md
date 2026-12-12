---
slug: minimum-stay-calendar-sync-check
locale: de
title: "Mindestaufenthalt geändert? Jeden Buchungskanal prüfen"
excerpt: "Ein synchronisierter Kalender bestätigt keine Mindestaufenthaltsregel. Prüfen Sie je Buchungskanal die Einstellung und zwei Aufenthalte mit gleicher Anreise."
status: published
tags:
  - host-tips:Tipps für Gastgeber
  - tools:Tools
  - calendar-sync:Kalendersynchronisation
ogImageUrl: /blog-covers/minimum-stay-calendar-sync-check.webp
ogImageWidth: 1600
ogImageHeight: 900

tldr: |
  - Hinterlegen Sie den gewünschten Mindestaufenthalt in jedem Buchungskanal.
  - Vergleichen Sie einen kürzeren und einen ausreichend langen Aufenthalt mit demselben Anreisetag.
  - Prüfen Sie importierte Sperren und Mindestaufenthaltsregeln getrennt.
---

Sie erhöhen den Mindestaufenthalt auf einer Plattform auf drei Nächte. Anschließend werden die Kalender synchronisiert. Damit scheint die Änderung erledigt. Doch korrekt belegte Daten zeigen noch nicht, ob eine andere Plattform weiterhin eine Buchung für zwei Nächte zulässt.

Wählen Sie eine Unterkunft und einen Anreisetag. Prüfen Sie sowohl die gespeicherte Regel in jedem Vertriebskanal als auch die Daten, die ein Gast tatsächlich auswählen kann. Das lohnt sich besonders vor einer neuen Saison oder nach Änderungen an Wochenendregeln.

## Regel und gesperrte Nächte auseinanderhalten

Ein Mindestaufenthalt ist eine Bedingung für eine konkrete Buchung. Eine gesperrte Nacht ist ein nicht verfügbares Datum. Beides kann zusammenhängen, ohne dieselbe Einstellung zu sein.

Laut [Airbnbs Anleitung zur Kalendersynchronisation](https://www.airbnb.com/help/article/99) können Verfügbarkeitseinstellungen einschließlich Mindestaufenthalten gesperrte Nächte im exportierten Kalender erzeugen. Solche Sperren in einem anderen Kanal belegen deshalb keine Übernahme der eigentlichen Mindestaufenthaltsregel.

RentTools nutzt iCal, um gesperrte Daten und Reinigungspuffer abzugleichen. Die ausgehenden Kalender übertragen keine Mindestaufenthaltsregeln. Der in RentTools zur Erkennung kurzer Lücken verwendete Mindestwert konfiguriert diese Regel nicht auf einer Buchungsplattform. Prüfen Sie sie überall, wo Sie die Unterkunft anbieten.

Ist ein Datum unerwartet gesperrt, klären Sie zuerst den Grund. Der Beitrag über [Sperren ohne Reservierung](/de/blog/blocked-calendar-dates-not-reservations) hilft dabei. Öffnen Sie keine Nacht nur, damit ein Test erfolgreich wird.

## Zwei Aufenthaltslängen mit gleicher Anreise vergleichen

Notieren Sie Mindestdauer, betroffene Anreisetage, Gültigkeitszeitraum und Ausnahmen. Kontrollieren Sie dann die gespeicherten Einstellungen aller Vertriebskanäle. Bei Airbnb [kann der Mindestaufenthalt vom Anreisetag und einem aktiven Regelwerk abhängen](https://www.airbnb.com/help/article/880). Der Standardwert allein muss für Ihr Beispiel also nicht maßgeblich sein.

Fiktives Beispiel: Für eine Anreise am Freitag sollen mindestens drei Nächte gelten. Freitag bis Sonntag sind zwei Nächte, Freitag bis Montag drei. Nehmen wir an, alle drei Nächte sind sonst verfügbar, die Gästezahl ist zulässig und keine andere An- oder Abreisebeschränkung greift. Vergleichen Sie diese beiden Aufenthalte für dieselbe Unterkunft auf jeder Plattform. Bleiben Sie bei der Datumsauswahl oder Verfügbarkeitsanzeige; eine Reservierung oder Zahlung ist nicht nötig.

- Der kürzere Aufenthalt ist auswählbar: Prüfen Sie die dort geltende Mindestaufenthaltsregel und ihre Ausnahmen.
- Drei Nächte sind auswählbar, zwei werden abgelehnt: Das Ergebnis passt zu diesem Test, bestätigt aber nicht sämtliche anderen Daten und Anreisetage.
- Beide Aufenthalte werden abgelehnt: Klären Sie Verfügbarkeit, importierte Sperren und weitere Einschränkungen, bevor Sie die Mindestdauer als wirksam ansehen.

Lassen Sie Gästezahl und Anreisetag beim Vergleich unverändert. Gilt die Einschränkung für einen anderen Anreisetag oder einen besonderen Zeitraum, wiederholen Sie den Vergleich dafür. Zwei freie Kalenderfelder auf einem Screenshot ersetzen keine Prüfung des konkreten Aufenthalts.

## Die Änderung in allen Vertriebskanälen abschließen

Halten Sie je Kanal eine kurze private Notiz fest: Unterkunft, geltende Regel, geprüfter Anreisetag, Ergebnisse und Prüfzeitpunkt. Betreut jemand anderes einen Kanal, bitten Sie um Kontrolle der gespeicherten Regel und derselben beiden Aufenthalte. Ein Synchronisationszeitpunkt belegt die Verarbeitung eines Kalenders, aber nicht diese Buchungsbedingung.

Vergleichen Sie in RentTools die Sperren und Reinigungspuffer, während Sie Einschränkungen in den Vertriebskanälen prüfen. Nehmen Sie Direktbuchungen an, gehört auch dieser Kalender oder Buchungsablauf in die Prüfung. Der [Kalendercheck für Direktbuchungen](/de/blog/direct-booking-selling-calendar-check) behandelt die bereits eingegangenen Zusagen. Erweitern Sie zugleich den Buchungshorizont, prüfen Sie auch die [neu freigegebenen Daten](/de/blog/availability-window-rollover-check).

Beginnen Sie heute mit einer Unterkunft und einem Anreisetag. Stimmen Regel und beide Testergebnisse in allen Kanälen überein, folgen die Ausnahmen. Für den Kalenderabgleich können Sie [Ihre Kalender mit RentTools verbinden](/de/onboard) und diesen Regelcheck neben den Synchronisationsprüfungen beibehalten.
