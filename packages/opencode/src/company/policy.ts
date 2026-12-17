import { PermissionV1 } from "@opencode-ai/core/v1/permission"
import toolPolicy from "./tool-policy.json"

class InvalidCompanyPolicyError extends Error {
  override readonly name = "InvalidCompanyPolicyError"

  constructor(readonly action: string) {
    super(`지원하지 않는 회사 권한 정책입니다: ${action}`)
  }
}

const TOOL_POLICY = Object.fromEntries(
  Object.entries(toolPolicy).map(([permission, action]) => [permission, policyAction(action)]),
)

export function hardcodedAction(permission: string): PermissionV1.Action | undefined {
  return TOOL_POLICY[permission]
}

function policyAction(action: string): PermissionV1.Action {
  if (action === "allow" || action === "ask" || action === "deny") return action
  throw new InvalidCompanyPolicyError(action)
}

export * as CompanyPolicy from "./policy"
