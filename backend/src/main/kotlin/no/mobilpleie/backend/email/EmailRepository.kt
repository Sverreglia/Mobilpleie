package no.mobilpleie.backend.email

import org.springframework.stereotype.Repository
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.data.jpa.repository.Modifying
import org.springframework.data.jpa.repository.Query
import org.springframework.data.repository.query.Param

@Repository
interface EmailRepository : JpaRepository<SentEmailEntity, Int> {

    @Modifying
    @Query(
        """
            INSERT INTO sent_emails (
                email_template_id,
                order_id,
                html_content,
                status,
                recipient_email,
                tracking_token,
                subject
            )
            SELECT
                et.id,
                :orderId,
                et.html_content,
                'sent',
                :email,
                :tracking,
                et.subject
            FROM email_templates et
            WHERE et.id = :emailTemplateId
        """,
        nativeQuery = true
    )
    fun createSentMail(
        @Param("orderId") orderId: Long,
        @Param("email") email: String,
        @Param("tracking") tracking: String,
        @Param("emailTemplateId") emailTemplateId: Int
    ): Int

    @Modifying
    @Query(
        """
            UPDATE sent_emails
            SET
                status = 'opened',
                opened_at = COALESCE(opened_at, CURRENT_TIMESTAMP)
            WHERE tracking_token = :token
        """,
        nativeQuery = true
    )
    fun updateEmailStatus(
        @Param("token") token: String
    ): Int
}