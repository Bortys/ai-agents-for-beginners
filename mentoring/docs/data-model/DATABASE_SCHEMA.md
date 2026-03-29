# Database Schema

## ERD (Entity Relationship Diagram)
*TBD: Wstawić diagram ERD*

## Prisma Schema Overview

### Users
* id, email, password_hash, role (MENTOR, MENTEE, ADMIN)
* profile details

### Meetings
* id, title, start_time, end_time, status
* mentor_id, mentee_id
* notes, agenda

### Goals (OKR)
* id, title, description, progress
* user_id, type (OBJECTIVE, KEY_RESULT)

### Resources
* id, title, url, type
* tags

## Strategia backupu
* Codzienne snapshoty bazy danych.
* Point-in-time recovery.
