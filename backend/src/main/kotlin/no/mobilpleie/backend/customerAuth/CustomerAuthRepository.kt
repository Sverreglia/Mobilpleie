
package no.mobilpleie.backend.customerAuth

import no.mobilpleie.backend.customerAuth.dto.LoginToken
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.data.jpa.repository.Modifying
import org.springframework.data.jpa.repository.Query
import org.springframework.data.repository.query.Param
import org.springframework.transaction.annotation.Transactional
import org.springframework.stereotype.Repository

@Repository
interface CustomerAuthRepository : JpaRepository<LoginToken, Int> {

    @Modifying
    @Transactional
    @Query(
        """
            INSERT INTO login_tokens (account_id, token_hash, expires_at)
            VALUES (:customerId, :hashToken, DATE_ADD(NOW(), INTERVAL 1 HOUR))
        """,
        nativeQuery = true
    )
    fun insertToken(
        @Param("customerId") customerId: Int,
        @Param("hashToken") token: String
    ): Int


    @Query(
        """
            SELECT account_id
            FROM login_tokens
            WHERE token_hash = :token
            AND used_at IS NULL
            AND expires_at > NOW()
        """,
        nativeQuery = true
    )
    fun checkToken(@Param("token") token: String): Int?


    @Modifying
    @Transactional
    @Query(
        """
            UPDATE login_tokens
            SET used_at = NOW()
            WHERE token_hash = :token
            AND used_at IS NULL
            AND expires_at > NOW()
        """,
        nativeQuery = true
    )
    fun consumeToken(@Param("token") token: String): Int


    @Query(
        """
            SELECT id
            FROM customer_accounts
            WHERE email = :email
        """,
        nativeQuery = true
    )
    fun getLoginAccountId(@Param("email") email: String): Int?


    @Query(
        """
            SELECT customer_id
            FROM customer_accounts
            WHERE id = :accountId
        """,
        nativeQuery = true
    )
    fun getCustomerIdFromAccountId(@Param("accountId") accountId: Int): Int?
}
