package no.mobilpleie.backend.customerAuth.dto

import jakarta.persistence.*
import java.time.LocalDateTime

@Entity
@Table(name = "login_tokens")
class LoginToken(

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    val id: Int? = null,

    @Column(name = "account_id", nullable = false)
    val accountId: Int,

    @Column(name = "token_hash", nullable = false, unique = true, length = 64)
    val tokenHash: String,

    @Column(name = "expires_at", nullable = false)
    val expiresAt: LocalDateTime,

    @Column(name = "used_at")
    val usedAt: LocalDateTime? = null,

    @Column(name = "created_at", insertable = false, updatable = false)
    val createdAt: LocalDateTime? = null
)
