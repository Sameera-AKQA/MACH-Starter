const DEFAULT_NEW_RELIC_LOG_API_URL = 'https://log-api.newrelic.com/log/v1'

export type NewRelicIngestFailure = Readonly<{
  status: number
  body: string
}>

/**
 * Sends a single log line to New Relic Log API v1 (JSON array of log bundles).
 * @see https://docs.newrelic.com/docs/logs/log-api/introduction-log-api/
 */
export async function sendDeploymentFailureLogToNewRelic(
  record: Record<string, string | number | undefined | null>,
  licenseKey: string,
  logApiUrl?: string,
): Promise<true | NewRelicIngestFailure> {
  const url = logApiUrl?.trim() || DEFAULT_NEW_RELIC_LOG_API_URL
  const timestampMs = Date.now()

  const body = JSON.stringify([
    {
      logs: [
        {
          timestamp: timestampMs,
          message: String(record.message ?? 'Vercel deployment failed'),
          attributes: record,
        },
      ],
    },
  ])

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Api-Key': licenseKey,
      'Content-Type': 'application/json',
    },
    body,
  })

  return response.ok
    ? true
    : {
        status: response.status,
        body: await response.text(),
      }
}
