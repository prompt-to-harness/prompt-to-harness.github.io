import re
import urllib.parse


def parse_model_settings(payload, *, current_base, current_key, default_effort):
    """仅同一个接口地址可以沿用进程中的 Key，返回值不得直接发给浏览器。"""
    if not isinstance(payload, dict) or not isinstance(payload.get('api_key', ''), str):
        raise ValueError('请输入有效的模型配置')
    base, key, model = [
        value.strip() if isinstance(value, str) else ''
        for value in (payload.get('base_url'), payload.get('api_key'), payload.get('model'))
    ]
    if not key and current_key:
        if base.rstrip('/') != current_base.rstrip('/'):
            raise ValueError('更换接口地址后，请重新输入 API Key')
        key = current_key
    if not re.fullmatch(r'[!-~]{12,1000}', key):
        raise ValueError('请输入 12 到 1000 位的 API Key，不含空格')
    if not model or len(model) > 256 or any(character.isspace() for character in model):
        raise ValueError('请输入服务商提供的模型名称')
    try:
        address = urllib.parse.urlsplit(base)
        address.port  # Reject invalid port numbers before accepting the address.
    except ValueError:
        raise ValueError('请输入有效的 Base URL') from None
    local_model = address.scheme == 'http' and address.hostname in {'127.0.0.1', 'localhost', '::1'}
    if (not address.hostname or (address.scheme != 'https' and not local_model)
            or not re.fullmatch(r'[!-~]{1,2048}', base)
            or address.username is not None or '?' in base or '#' in base
            or address.path.rstrip('/').endswith('/chat/completions')):
        raise ValueError('请输入服务商的 HTTPS Base URL，末尾无需填写 /chat/completions')
    effort = payload.get('effort', default_effort)
    if not isinstance(effort, str) or len(effort) > 64:
        raise ValueError('请输入有效的推理档位')
    return base.rstrip('/'), key, model, effort.strip()
